import { ServiceTemplate, serviceMetadata } from "@/components/templates/ServiceTemplate";

export const metadata = serviceMetadata("concierge-security");

export default function Page() {
  return <ServiceTemplate slug="concierge-security" />;
}
