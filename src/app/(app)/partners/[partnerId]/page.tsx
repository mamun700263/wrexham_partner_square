import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PartnerDetailView } from "@/features/partners/PartnerDetailView";
import { findPartnerById, getPartnerDetail } from "@/mocks/partners";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ partnerId: string }>;
}): Promise<Metadata> {
  const { partnerId } = await params;
  const partner = findPartnerById(partnerId);
  return {
    title: partner ? `${partner.name} | Partner Compliance` : "Partner detail | Partner Compliance",
  };
}

export default async function PartnerDetailPage({
  params,
}: {
  params: Promise<{ partnerId: string }>;
}) {
  const { partnerId } = await params;
  const partner = getPartnerDetail(partnerId);
  if (!partner) notFound();

  return <PartnerDetailView partner={partner} />;
}
