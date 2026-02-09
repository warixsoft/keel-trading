"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
const items = [{ href: "/home", label: "tape" }, { href: "/fill", label: "fill" }, { href: "/settings", label: "you" }];
export function MobileNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-20 flex border-t border-keel-lime/20 bg-keel-void md:hidden">
      {items.map((i) => (
        <Link key={i.href} href={i.href} className={cn("flex-1 py-3 text-center font-mono text-[10px] uppercase", pathname === i.href ? "text-keel-lime" : "text-keel-ash")}>{i.label}</Link>
      ))}
    </nav>
  );
}
