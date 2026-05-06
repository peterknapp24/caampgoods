"use client";

import { useState } from "react";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import clsx from "clsx";
import {
  navTree,
  navFlat,
  isBranch,
  type NavNode,
} from "@/lib/site-config";
import { useCartStore } from "@/lib/cart-store";

type Props = {
  open: boolean;
  onClose: () => void;
  cartCount: number;
};

export function NavDrawer({ open, onClose, cartCount }: Props) {
  const setCartOpen = useCartStore((s) => s.setOpen);

  return (
    <Dialog.Root open={open} onOpenChange={(o) => !o && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/20 backdrop-blur-sm" />
        <Dialog.Content
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-fog text-ink"
          aria-describedby={undefined}
        >
          <Dialog.Title className="sr-only">Menu</Dialog.Title>
          <div className="flex items-center justify-between px-4 py-4 sm:px-6">
            <Link
              href="/"
              onClick={onClose}
              className="font-display text-lg uppercase tracking-tight"
            >
              Caamp Goods
            </Link>
            <Dialog.Close className="font-mono text-xs uppercase tracking-[0.2em] text-ink transition-colors hover:text-saddle">
              Close
            </Dialog.Close>
          </div>
          <nav className="flex-1 px-4 pb-12 pt-8 sm:px-6">
            <ul className="space-y-1">
              {navTree.map((node) => (
                <NavItem key={node.label} node={node} onClose={onClose} />
              ))}
              {navFlat.map((leaf) => (
                <li key={leaf.label}>
                  <Link
                    href={leaf.href}
                    onClick={onClose}
                    className="block py-2 font-display text-4xl uppercase tracking-tight transition-colors hover:text-saddle sm:text-5xl"
                  >
                    {leaf.label}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    setCartOpen(true);
                  }}
                  className="block w-full py-2 text-left font-display text-4xl uppercase tracking-tight transition-colors hover:text-saddle sm:text-5xl"
                >
                  Cart
                  {cartCount > 0 && (
                    <span className="ml-3 align-middle font-mono text-base text-saddle">
                      [{cartCount}]
                    </span>
                  )}
                </button>
              </li>
            </ul>
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function NavItem({
  node,
  onClose,
  depth = 0,
}: {
  node: NavNode;
  onClose: () => void;
  depth?: number;
}) {
  const [expanded, setExpanded] = useState(false);

  if (!isBranch(node)) {
    return (
      <li>
        <Link
          href={node.href}
          onClick={onClose}
          className={clsx(
            "block py-1.5 transition-colors hover:text-saddle",
            depth === 0 &&
              "font-display text-4xl uppercase tracking-tight sm:text-5xl",
            depth === 1 &&
              "font-display text-2xl uppercase tracking-tight sm:text-3xl",
            depth >= 2 && "font-mono text-sm uppercase tracking-[0.15em]",
          )}
          style={depth > 0 ? { paddingLeft: `${depth * 1.25}rem` } : undefined}
        >
          {node.label}
        </Link>
      </li>
    );
  }

  return (
    <li>
      <button
        type="button"
        onClick={() => setExpanded((e) => !e)}
        className={clsx(
          "flex w-full items-center justify-between py-1.5 text-left transition-colors hover:text-saddle",
          depth === 0 &&
            "font-display text-4xl uppercase tracking-tight sm:text-5xl",
          depth === 1 &&
            "font-display text-2xl uppercase tracking-tight sm:text-3xl",
        )}
        style={depth > 0 ? { paddingLeft: `${depth * 1.25}rem` } : undefined}
        aria-expanded={expanded}
      >
        <span>{node.label}</span>
        <span className="font-mono text-sm">{expanded ? "−" : "+"}</span>
      </button>
      {expanded && (
        <ul className="space-y-0.5 pb-2">
          {node.children.map((child) => (
            <NavItem
              key={child.label}
              node={child}
              onClose={onClose}
              depth={depth + 1}
            />
          ))}
        </ul>
      )}
    </li>
  );
}
