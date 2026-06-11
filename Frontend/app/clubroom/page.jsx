import ClubroomPage from "@/features/clubroom/ui/ClubroomPage";
import { pageMetadata } from "@/shared/seo/siteMetadata";

export const metadata = pageMetadata({
  title: "Office & Space — Club Room & Workspaces",
  description:
    "Magneto Office & Space — Club Room stays, guest rooms, and Magneto Offizo workspaces on G.E. Road, Raipur.",
  keywords: ["Magneto Office Space", "Magneto Clubroom", "office space Raipur", "Magneto Offizo"],
  path: "/clubroom",
});

export default function Page() {
  return <ClubroomPage />;
}
