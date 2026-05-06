"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import clsx from "clsx";
import { NavDrawer } from "./nav-drawer";
import { useCartStore } from "@/lib/cart-store";

export function Header() {
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    setCount(useCartStore.getState().items.length);
    return useCartStore.subscribe((state) => setCount(state.items.length));
  }, []);

  if (pathname.startsWith("/studio")) return null;

  const isLanding = pathname === "/";

  return (
    <>
      <header
        className={clsx(
          "fixed inset-x-0 top-0 z-40 flex items-center justify-between px-4 py-4 sm:px-6",
          !isLanding &&
            "border-b border-ink/10 bg-fog/85 backdrop-blur-sm",
        )}
      >
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className="font-mono text-xs uppercase tracking-[0.2em] text-ink transition-colors hover:text-saddle"
        >
          Menu
          {count > 0 && (
            <span className="ml-2 text-saddle">[{count}]</span>
          )}
        </button>
        {!isLanding && (
          <Link
            href="/"
            className="font-display text-base uppercase tracking-tight text-ink transition-colors hover:text-saddle sm:text-lg"
          >
            Caamp Goods
          </Link>
        )}
        {!isLanding && <span className="w-12" aria-hidden />}
      </header>
      <NavDrawer
        open={open}
        onClose={() => setOpen(false)}
        cartCount={count}
      />
    </>
  );
}
