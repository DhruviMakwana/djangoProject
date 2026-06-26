import { redirect } from "next/navigation";

/** Legacy route — Office & Space lives at /office */
export default function Page() {
  redirect("/office");
}
