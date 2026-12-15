import { redirect } from "next/navigation";

export default function ContentIndexRedirect() {
  redirect("/admin/pages");
}
