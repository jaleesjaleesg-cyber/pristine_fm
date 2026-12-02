import { ServiceTemplate, serviceMetadata } from "@/components/templates/ServiceTemplate";

export const metadata = serviceMetadata("drug-detection-dogs");

export default function Page() {
  return <ServiceTemplate slug="drug-detection-dogs" />;
}
