import { NextResponse, type NextRequest } from "next/server";
import { getAdmin } from "@/lib/admin/auth";
import {
  IMAGE_FOLDERS,
  type ImageFolder,
  isImageKitConfigured,
  uploadImage,
} from "@/lib/imagekit";

/** Admin-only image upload. The browser never sees the ImageKit private key. */
export async function POST(request: NextRequest) {
  // Reject requests that were not sent from this site.
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.headers.get("host")) {
    return NextResponse.json({ error: "Not allowed" }, { status: 403 });
  }

  const admin = await getAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Not allowed" }, { status: 401 });
  }
  if (!isImageKitConfigured()) {
    return NextResponse.json(
      { error: "Image storage is not set up yet (ImageKit keys missing)." },
      { status: 503 }
    );
  }

  try {
    const form = await request.formData();
    const file = form.get("file");
    const folder = String(form.get("folder") ?? "media");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file received" }, { status: 400 });
    }
    if (!IMAGE_FOLDERS.includes(folder as ImageFolder)) {
      return NextResponse.json({ error: "Invalid folder" }, { status: 400 });
    }
    const image = await uploadImage(file, folder as ImageFolder);
    return NextResponse.json(image);
  } catch (error) {
    const message =
      error instanceof Error &&
      /4 MB|JPG, PNG or WebP/.test(error.message)
        ? error.message
        : "Upload failed. Try again.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
