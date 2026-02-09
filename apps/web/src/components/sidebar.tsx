"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function Sidebar({ staff }: { staff: boolean }) {
  const pathname = usePathname();
  const items = [{ href: "/home", label: "tape" }, { href: "/fill", label: "fill" }, { href: "/settings", label: "you" }];
  return (
    <header className="flex items-center justify-between border-b border-keel-lime/20 px-4 py-3 font-mono text-xs text-keel-lime">
      <Link href="/home">KEEL</Link>
      <nav className="flex gap-4">
        {items.map((i) => (
          <Link key={i.href} href={i.href} className={cn(pathname === i.href ? "text-keel-lime" : "text-keel-ash")}>{i.label}</Link>
        ))}
        {staff ? <Link href="/risk" className={cn(pathname === "/risk" ? "text-keel-lime" : "text-keel-ash")}>risk</Link> : null}
      </nav>
    </header>
  );
}
