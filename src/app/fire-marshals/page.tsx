import { ServiceTemplate, serviceMetadata } from "@/components/templates/ServiceTemplate";

export const metadata = serviceMetadata("fire-marshals");

export default function Page() {
  return <ServiceTemplate slug="fire-marshals" />;
}
