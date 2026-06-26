import { redirect } from "next/navigation";

/** Legacy route — workspaces section lives on Office & Space (/office). */
export default function Page() {
  redirect("/office#offices");
}
