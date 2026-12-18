import { PartnerFormWizard } from "@/features/partners/PartnerFormWizard";
import { MOCK_APPROVED_COURSE_OPTIONS, MOCK_RULE_SET_OPTIONS } from "@/mocks/partners";

export const metadata = { title: "Add partner | Partner Compliance" };

export default function AddPartnerPage() {
  return (
    <PartnerFormWizard
      mode="create"
      courses={MOCK_APPROVED_COURSE_OPTIONS}
      ruleSets={MOCK_RULE_SET_OPTIONS}
    />
  );
}
