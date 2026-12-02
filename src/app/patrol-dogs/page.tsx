import { ServiceTemplate, serviceMetadata } from "@/components/templates/ServiceTemplate";

export const metadata = serviceMetadata("patrol-dogs");

export default function Page() {
  return <ServiceTemplate slug="patrol-dogs" />;
}
