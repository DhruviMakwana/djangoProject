import ClubroomPage from "@/features/clubroom/ui/ClubroomPage";
import { pageMetadata } from "@/shared/seo/siteMetadata";

export const metadata = pageMetadata({
  title: "Clubroom — Guest Rooms & Stays",
  description:
    "Magneto Clubroom guest rooms and hotel-style stays at Magneto The Mall, Raipur — comfortable accommodation steps from shopping, dining, and entertainment.",
  keywords: ["Magneto Clubroom", "guest rooms Raipur", "hotel near Magneto Mall"],
  path: "/clubroom",
});

export default function Page() {
  return <ClubroomPage />;
}
