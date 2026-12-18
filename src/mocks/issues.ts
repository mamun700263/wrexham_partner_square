import type { Issue } from "@/types";

/** Sample data taken from the Stitch export. Used until the real API is connected. */
export const MOCK_ISSUES: Issue[] = [
  {
    id: "ISS-1042",
    partnerName: "Thames Valley Institute",
    courseTitle: "BSc (Hons) Computing",
    category: "Tuition fee",
    summary: "BSc Computing fee listed as £8,900 (approved: £9,250)",
    severity: "high",
    status: "overdue",
    detectedOn: "2026-11-28",
    foundText: "Annual UK tuition fee: £8,900 per academic year.",
    approvedText: "Annual UK tuition fee: £9,250 per academic year (2026/27 schedule).",
  },
  {
    id: "ISS-1047",
    partnerName: "Alderney Business College",
    courseTitle: "MBA",
    category: "Branding",
    summary: "Outdated Northbridge crest on MBA landing page",
    severity: "medium",
    status: "under_review",
    detectedOn: "2026-12-01",
    foundText: "Page header shows the previous Northbridge crest.",
    approvedText: "Use the current crest from the University brand guidelines.",
  },
  {
    id: "ISS-1051",
    partnerName: "Cromwell Design School",
    courseTitle: "BA Graphic Design",
    category: "Unauthorised claim",
    summary: 'Unapproved "Guaranteed UK Visa" claim in header banner',
    severity: "high",
    status: "new",
    detectedOn: "2026-12-03",
    foundText: "Guaranteed UK Visa for every international student.",
    approvedText: "Partners must not make visa outcome guarantees.",
  },
];
