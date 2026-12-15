"use server";

import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { deleteImage, isFileId } from "@/lib/imagekit";

export async function deleteMedia(formData: FormData) {
  await requireAdmin();
  const fileId = String(formData.get("fileId") ?? "");
  if (!isFileId(fileId)) redirect("/admin/media?notice=error");
  await deleteImage(fileId);
  redirect("/admin/media?notice=deleted");
}
