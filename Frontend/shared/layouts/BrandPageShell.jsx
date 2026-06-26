"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function getBrandPageId(pathname) {
  if (!pathname || pathname === "/") return "home";
  const segment = pathname.replace(/^\//, "").split("/")[0] || "home";
  if (segment === "office") return "clubroom";
  return segment;
}

export default function BrandPageShell({ children }) {
  const pathname = usePathname();
  const pageId = getBrandPageId(pathname);

  useEffect(() => {
    document.body.setAttribute("data-brand-page", pageId);
    return () => document.body.removeAttribute("data-brand-page");
  }, [pageId]);

  return (
    <div className="site-page-shell" data-brand-page={pageId}>
      {children}
    </div>
  );
}
