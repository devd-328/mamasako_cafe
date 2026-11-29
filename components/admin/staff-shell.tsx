"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ClipboardList, Coffee, ExternalLink, LogOut } from "lucide-react";
import { browserClient } from "@/lib/supabase";
import { LOGO } from "@/lib/site";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/admin", label: "Orders", icon: ClipboardList },
  { href: "/admin/menu", label: "Menu", icon: Coffee },
];

// UX gate only: the real protection is row-level security, which refuses non-staff on every query.
export function StaffShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const path = usePathname();
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    const sb = browserClient();
    (async () => {
      const { data: { session } } = await sb.auth.getSession();
      const { data: staff } = session ? await sb.rpc("is_staff") : { data: false };
      if (staff !== true) router.replace("/admin/login");
      else setEmail(session!.user.email ?? "");
    })();
    const { data: sub } = sb.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") router.replace("/admin/login");
    });
    return () => sub.subscription.unsubscribe();
  }, [router]);

  if (email === null) {
    return <div className="grid min-h-dvh place-items-center text-muted-foreground">Checking your sign-in…</div>;
  }

  return (
    <div className="min-h-dvh md:grid md:grid-cols-[220px_1fr]">
      <aside className="sticky top-0 z-20 flex items-center gap-2 bg-sidebar px-3 py-2 text-sidebar-foreground md:h-dvh md:flex-col md:items-stretch md:gap-1 md:p-4">
        <Link href="/admin" className="mr-auto flex items-center gap-2 md:mb-6 md:mr-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO} alt="" className="size-10 rounded-full bg-background p-1" />
          <span className="hidden font-heading text-lg font-semibold text-sidebar-primary sm:inline">Mamasako</span>
        </Link>
        {NAV.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            aria-current={path === href ? "page" : undefined}
            className={cn(
              "flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors hover:bg-sidebar-accent",
              path === href && "bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary",
            )}
          >
            <Icon className="size-4" />{label}
          </Link>
        ))}
        <div className="md:mt-auto md:space-y-1">
          <a href="/" target="_blank" className="hidden min-h-11 items-center gap-2 rounded-full px-4 text-sm hover:bg-sidebar-accent md:flex">
            <ExternalLink className="size-4" />View website
          </a>
          <p className="hidden truncate px-4 text-xs opacity-60 md:block">{email}</p>
          <button
            type="button"
            onClick={() => browserClient().auth.signOut()}
            className="flex min-h-11 items-center gap-2 rounded-full px-4 text-sm hover:bg-sidebar-accent"
            aria-label="Sign out"
          >
            <LogOut className="size-4" /><span className="hidden md:inline">Sign out</span>
          </button>
        </div>
      </aside>
      <main className="min-w-0 p-4 md:p-8">{children}</main>
    </div>
  );
}
