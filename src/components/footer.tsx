"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NewsletterForm } from "./newsletter-form";
import { contactEmail, social } from "@/lib/site-config";

export function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/studio")) return null;

  return (
    <footer className="mt-24 border-t border-ink/15 px-4 py-12 sm:px-6">
      <div className="mx-auto grid w-full max-w-6xl gap-12 md:grid-cols-3">
        <div className="md:col-span-2">
          <h2 className="font-display text-2xl uppercase tracking-tight text-ink">
            Newsletter
          </h2>
          <p className="mt-2 max-w-md font-body text-sm text-ink-soft">
            Weekly dispatches from the archive. New arrivals, drop announcements,
            occasional field notes.
          </p>
          <div className="mt-5">
            <NewsletterForm />
          </div>
        </div>
        <div className="flex flex-col gap-3 font-mono text-xs uppercase tracking-[0.15em]">
          <a
            href={social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink transition-colors hover:text-saddle"
          >
            Instagram
          </a>
          <a
            href={`mailto:${contactEmail}`}
            className="text-ink transition-colors hover:text-saddle"
          >
            {contactEmail}
          </a>
          <Link
            href="/shipping"
            className="text-ink transition-colors hover:text-saddle"
          >
            Shipping
          </Link>
          <Link
            href="/pick-up"
            className="text-ink transition-colors hover:text-saddle"
          >
            Pick Up
          </Link>
          <Link
            href="/about"
            className="text-ink transition-colors hover:text-saddle"
          >
            About
          </Link>
        </div>
      </div>
      <div className="mx-auto mt-12 flex w-full max-w-6xl items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-ink-soft">
        <span>© {new Date().getFullYear()} Caamp Goods</span>
        <span>Curated archive resale</span>
      </div>
    </footer>
  );
}
