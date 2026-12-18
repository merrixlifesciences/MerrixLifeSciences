import "server-only";

/**
 * ImageKit media storage. The private key is only used here, on the server.
 * Uploads go through our own admin-only route so we control the file type,
 * the size and the folder.
 */

export const IMAGE_FOLDERS = ["products", "categories", "media"] as const;
export type ImageFolder = (typeof IMAGE_FOLDERS)[number];

export const MAX_IMAGE_BYTES = 4 * 1024 * 1024; // stays under hosting body limits
const ROOT_FOLDER = "/merrix";

export interface StoredImage {
  url: string;
  fileId: string;
}

export interface MediaFile extends StoredImage {
  name: string;
  size: number;
  createdAt: string;
}

function config() {
  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
  const endpoint = (process.env.IMAGEKIT_URL_ENDPOINT || process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT)?.replace(/\/+$/, "");
  if (!privateKey || !endpoint) return null;
  return { privateKey, endpoint };
}

export function isImageKitConfigured() {
  return config() !== null;
}

/** Only images that live on our own ImageKit account are accepted. */
export function isOwnImageUrl(url: string) {
  const cfg = config();
  return !!cfg && url.startsWith(`${cfg.endpoint}/`) && url.length < 600;
}

export function isFileId(value: string) {
  return /^[a-zA-Z0-9]{8,64}$/.test(value);
}

function authHeader(privateKey: string) {
  return `Basic ${Buffer.from(`${privateKey}:`).toString("base64")}`;
}

/** Checks the first bytes of the file, not the name or the type the browser sent. */
export function detectImageType(bytes: Uint8Array): "jpg" | "png" | "webp" | null {
  if (bytes.length > 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff)
    return "jpg";
  if (
    bytes.length > 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47
  )
    return "png";
  if (
    bytes.length > 12 &&
    String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" &&
    String.fromCharCode(...bytes.slice(8, 12)) === "WEBP"
  )
    return "webp";
  return null;
}

export async function uploadImage(
  file: File,
  folder: ImageFolder
): Promise<StoredImage> {
  const cfg = config();
  if (!cfg) throw new Error("ImageKit is not configured");
  if (file.size === 0 || file.size > MAX_IMAGE_BYTES)
    throw new Error("Image must be smaller than 4 MB");

  const bytes = new Uint8Array(await file.arrayBuffer());
  const type = detectImageType(bytes);
  if (!type) throw new Error("Only JPG, PNG or WebP images are allowed");

  const body = new FormData();
  body.set("file", new Blob([bytes]), `upload.${type}`);
  body.set("fileName", `${folder}.${type}`);
  body.set("folder", `${ROOT_FOLDER}/${folder}`);
  body.set("useUniqueFileName", "true");

  const res = await fetch("https://upload.imagekit.io/api/v1/files/upload", {
    method: "POST",
    headers: { Authorization: authHeader(cfg.privateKey) },
    body,
  });
  if (!res.ok) throw new Error("Image upload failed");
  const json = (await res.json()) as { url?: string; fileId?: string };
  if (!json.url || !json.fileId) throw new Error("Image upload failed");
  return { url: json.url, fileId: json.fileId };
}

export async function deleteImage(fileId: string): Promise<void> {
  const cfg = config();
  if (!cfg || !isFileId(fileId)) return;
  try {
    await fetch(`https://api.imagekit.io/v1/files/${fileId}`, {
      method: "DELETE",
      headers: { Authorization: authHeader(cfg.privateKey) },
    });
  } catch {
    // A failed clean-up must not block the admin's action.
  }
}

export async function listImages(limit = 60): Promise<MediaFile[]> {
  const cfg = config();
  if (!cfg) return [];
  try {
    const params = new URLSearchParams({
      // ImageKit lists one folder at a time. The library uploads into "media", so list that one;
      // listing the root folder returns nothing because every file is inside a sub-folder.
      path: `${ROOT_FOLDER}/media`,
      type: "file",
      sort: "DESC_CREATED",
      limit: String(limit),
    });
    const res = await fetch(`https://api.imagekit.io/v1/files?${params}`, {
      headers: { Authorization: authHeader(cfg.privateKey) },
      cache: "no-store",
    });
    if (!res.ok) return [];
    const rows = (await res.json()) as Array<{
      fileId: string;
      url: string;
      name: string;
      size: number;
      createdAt: string;
    }>;
    return rows.map((r) => ({
      fileId: r.fileId,
      url: r.url,
      name: r.name,
      size: r.size,
      createdAt: r.createdAt,
    }));
  } catch {
    return [];
  }
}
