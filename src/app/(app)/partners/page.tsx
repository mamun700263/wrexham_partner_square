import { PartnersDirectory } from "@/features/partners/PartnersDirectory";
import { MOCK_PARTNERS } from "@/mocks/partners";

export const metadata = { title: "Partners | Partner Compliance" };

export default function PartnersPage() {
  return <PartnersDirectory initialPartners={MOCK_PARTNERS} />;
}
