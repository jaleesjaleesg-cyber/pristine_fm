import { ServiceTemplate, serviceMetadata } from "@/components/templates/ServiceTemplate";

export const metadata = serviceMetadata("search-dogs");

export default function Page() {
  return <ServiceTemplate slug="search-dogs" />;
}
