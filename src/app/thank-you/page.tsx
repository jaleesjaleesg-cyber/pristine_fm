import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { LeadTracker } from "./LeadTracker";
import { ThankYouView } from "@/components/pages/ThankYouView";

export const metadata: Metadata = pageMetadata({
  title: "Thank You",
  description: "Your enquiry has reached the Pristine FM control room.",
  path: "/thank-you/",
  noindex: true,
});

export default function ThankYouPage() {
  return (
    <>
      <LeadTracker />
      <ThankYouView />
    </>
  );
}
