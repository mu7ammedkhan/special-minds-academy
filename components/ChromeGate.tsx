"use client";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

// The staff workspace and the instructor dashboard are full-screen tools with
// their own sidebar, as on specialminds.ae, so the public site's header,
// footer, WhatsApp button and smooth scrolling stay off them. Everywhere else,
// including the student portal, keeps the Academy chrome.
const WORKSPACES = ["/staff", "/partner"];

export function ChromeGate({ children }: { children: ReactNode }) {
  const path = usePathname() ?? "/";
  const inWorkspace = WORKSPACES.some((w) => path === w || path.startsWith(`${w}/`));
  return inWorkspace ? null : <>{children}</>;
}
