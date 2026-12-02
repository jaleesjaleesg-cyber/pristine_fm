import { ServiceTemplate, serviceMetadata } from "@/components/templates/ServiceTemplate";

export const metadata = serviceMetadata("manned-guarding");

export default function Page() {
  return <ServiceTemplate slug="manned-guarding" />;
}
