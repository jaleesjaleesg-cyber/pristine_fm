import { ServiceTemplate, serviceMetadata } from "@/components/templates/ServiceTemplate";

export const metadata = serviceMetadata("static-site-security");

export default function Page() {
  return <ServiceTemplate slug="static-site-security" />;
}
