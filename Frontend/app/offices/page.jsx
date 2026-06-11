import { redirect } from "next/navigation";

/** Legacy route — offices content lives on Office & Space (/clubroom). */
export default function OfficesRedirectPage() {
  redirect("/clubroom#offices");
}
