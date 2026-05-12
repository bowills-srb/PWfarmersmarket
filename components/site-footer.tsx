import Link from "next/link";
import { Leaf, MapPin, Clock, Mail } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted/30 mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 font-serif text-lg font-semibold text-primary mb-3">
              <Leaf className="h-4 w-4" />
              Point Washington Farmers Market
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Connecting the community with fresh, local produce and artisan goods in the heart of the Emerald Coast.
            </p>
          </div>

          {/* Market Info */}
          <div>
            <h3 className="font-serif font-semibold mb-3 text-foreground">Market Info</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                123 Cabbage Rose Ln<br />Santa Rosa Beach, FL
              </li>
              <li className="flex items-start gap-2">
                <Clock className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                Saturdays 8am – 12pm<br />Year-round
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                hello@pwfarmersmarket.com
              </li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-serif font-semibold mb-3 text-foreground">Explore</h3>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/about", label: "About the Market" },
                { href: "/vendors", label: "Our Vendors" },
                { href: "/blog", label: "Market Blog" },
                { href: "/membership", label: "CSA Membership" },
                { href: "/contact", label: "Contact Us" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Point Washington Farmers Market. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
