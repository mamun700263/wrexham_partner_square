import { notFound } from "next/navigation";
import { PartnerFormWizard } from "@/features/partners/PartnerFormWizard";
import {
  MOCK_APPROVED_COURSE_OPTIONS,
  MOCK_RULE_SET_OPTIONS,
  buildPartnerFormValues,
  findPartnerById,
} from "@/mocks/partners";

export const metadata = { title: "Edit partner | Partner Compliance" };

export default async function EditPartnerPage({
  params,
}: {
  params: Promise<{ partnerId: string }>;
}) {
  const { partnerId } = await params;
  const partner = findPartnerById(partnerId);
  if (!partner) notFound();

  return (
    <PartnerFormWizard
      mode="edit"
      partnerId={partner.id}
      initialValues={buildPartnerFormValues(partner)}
      courses={MOCK_APPROVED_COURSE_OPTIONS}
      ruleSets={MOCK_RULE_SET_OPTIONS}
    />
  );
}
