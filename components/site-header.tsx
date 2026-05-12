"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Leaf, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/vendors", label: "Vendors" },
  { href: "/blog", label: "Blog" },
  { href: "/membership", label: "Membership" },
  { href: "/contact", label: "Contact" },
];

interface Props {
  user?: { email?: string } | null;
}

export function SiteHeader({ user }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-serif text-xl font-semibold text-primary">
          <Leaf className="h-5 w-5" />
          <span>Point Washington</span>
          <span className="hidden sm:inline text-foreground/60">Farmers Market</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          {user ? (
            <Button asChild size="sm" variant="outline" className="ml-2 gap-2">
              <Link href="/account">
                <User className="h-3.5 w-3.5" />
                My Account
              </Link>
            </Button>
          ) : (
            <Button asChild size="sm" className="ml-2">
              <Link href="/membership">Join CSA</Link>
            </Button>
          )}
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 rounded-md hover:bg-accent"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "md:hidden overflow-hidden transition-all duration-200",
          open ? "max-h-96 border-b border-border" : "max-h-0"
        )}
      >
        <nav className="container mx-auto flex flex-col gap-1 px-4 pb-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="py-2 text-sm font-medium text-muted-foreground hover:text-foreground"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          {user ? (
            <Button asChild size="sm" variant="outline" className="mt-2 w-full">
              <Link href="/account" onClick={() => setOpen(false)}>
                My Account
              </Link>
            </Button>
          ) : (
            <Button asChild size="sm" className="mt-2 w-full">
              <Link href="/membership" onClick={() => setOpen(false)}>
                Join CSA
              </Link>
            </Button>
          )}
        </nav>
      </div>
    </header>
  );
}
