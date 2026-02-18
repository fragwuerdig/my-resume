import { redirect } from "next/navigation"

export default function CVDownloadPage() {
  redirect("/cv?autoprint=1")
}
