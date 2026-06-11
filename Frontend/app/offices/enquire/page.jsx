import { redirect } from "next/navigation";

/** Legacy route — office enquiry lives under Office & Space. */
export default function OfficesEnquireRedirectPage() {
  redirect("/clubroom/offices/enquire");
}
