import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { QuoteView } from "@/components/pages/QuoteView";

export const metadata: Metadata = pageMetadata({
  title: "Get a Quote | Free Site Risk Assessment Check",
  description:
    "Book a free site risk assessment check. We visit your site and send a tailored security quote within 48 hours. Guards from £17.90 per hour.",
  path: "/get-a-quote/",
});

export default function QuotePage() {
  return <QuoteView />;
}
