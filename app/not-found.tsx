import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <p className="text-6xl mb-4">🌾</p>
      <h1 className="font-serif text-4xl font-semibold text-foreground mb-3">
        Page Not Found
      </h1>
      <p className="text-muted-foreground mb-8 max-w-sm">
        Looks like this page wandered off into the fields. Let&rsquo;s get you back to the market.
      </p>
      <Button asChild>
        <Link href="/">Back to Home</Link>
      </Button>
    </div>
  );
}
