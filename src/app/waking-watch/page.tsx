import { ServiceTemplate, serviceMetadata } from "@/components/templates/ServiceTemplate";

export const metadata = serviceMetadata("waking-watch");

export default function Page() {
  return <ServiceTemplate slug="waking-watch" />;
}
