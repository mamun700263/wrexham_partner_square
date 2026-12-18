import { PartnersDirectory } from "@/features/partners/PartnersDirectory";
import { MOCK_PARTNERS } from "@/mocks/partners";

export const metadata = { title: "Partners | Wrexham Partner Square" };

export default function PartnersPage() {
  return <PartnersDirectory initialPartners={MOCK_PARTNERS} />;
}
