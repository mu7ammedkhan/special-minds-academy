"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// icon is a pre-rendered element (e.g. <LayoutDashboard size={17} />), not a
// component reference — a component *type* can't be passed from a Server
// Component to a Client Component prop (not serializable across that
// boundary), but an already-rendered element can, the same way `children` does.
export type StaffNavItem = { href: string; label: string; icon: ReactNode };

export function StaffNav({ items }: { items: StaffNavItem[] }) {
  const pathname = usePathname();

  return (
    <nav className="flex-1 overflow-y-auto px-3" aria-label="Primary">
      {items.map(({ href, label, icon }) => {
        // Every Academy staff page sits under /staff/ibt, so its root item
        // ("Enrolments") matches only itself and a student's page
        // (/staff/ibt/<enrolment id>); the rest prefix-match as on
        // specialminds.ae, so /staff/ibt/questions/import still highlights
        // "Question bank".
        const active =
          href === "/staff/ibt"
            ? pathname === href || /^\/staff\/ibt\/[0-9a-f-]{36}$/i.test(pathname)
            : pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`group mb-0.5 flex items-center gap-3 rounded-full px-3.5 py-2.5 text-[0.9rem] font-medium transition ${
              active ? "bg-champagne font-semibold text-amethyst-deep" : "text-white/75 hover:bg-white/10 hover:text-white"
            }`}
          >
            <span className="shrink-0 [&>svg]:h-[17px] [&>svg]:w-[17px]">{icon}</span>
            <span className="truncate">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
