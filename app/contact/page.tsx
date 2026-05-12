import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { ContactForm } from "@/components/contact-form";
import { MapPin, Clock, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Point Washington Farmers Market. We'd love to hear from you — whether you're a potential vendor, member, or community supporter.",
};

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="mb-10">
        <Badge variant="secondary" className="mb-3">Get in Touch</Badge>
        <h1 className="font-serif text-5xl font-semibold text-foreground mb-4">Contact Us</h1>
        <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
          We love hearing from our community. Whether you have a question about membership,
          want to become a vendor, or just want to say hello — drop us a note.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Form */}
        <ContactForm />

        {/* Info */}
        <div className="space-y-8">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
              Market Information
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium text-foreground">Location</p>
                  <p className="text-sm text-muted-foreground">
                    123 Cabbage Rose Ln<br />Santa Rosa Beach, FL 32459
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium text-foreground">Market Hours</p>
                  <p className="text-sm text-muted-foreground">
                    Every Saturday<br />8:00am – 12:00pm
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium text-foreground">Email</p>
                  <p className="text-sm text-muted-foreground">hello@pwfarmersmarket.com</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="bg-accent/20 rounded-xl p-6">
            <h3 className="font-serif font-semibold text-foreground mb-2">
              Interested in Becoming a Vendor?
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We welcome applications from local farmers, food producers, and artisans.
              Our market is producer-only — you must grow, raise, catch, or make everything
              you sell. Use the contact form to introduce yourself and your products.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
