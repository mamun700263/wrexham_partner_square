import type {
  ApprovedCourseSummary,
  MonitoringRuleSetSummary,
  Partner,
  PartnerDetail,
  PartnerFormValues,
  PartnerIssueItem,
} from "@/types";

/**
 * Sample partner directory (24 institutions across 6 countries).
 * Page 1 (first 8) matches the Stitch Partners export.
 */
export const MOCK_PARTNERS: Partner[] = [
  {
    id: "thames-valley-institute",
    name: "Thames Valley Institute",
    country: "United Kingdom",
    websites: ["https://thamesvalley.ac.uk", "https://apply.thamesvalley.ac.uk"],
    courseCount: 14,
    openIssueCount: 4,
    complianceRate: 74,
    lastScanOn: "2026-12-03",
    status: "active",
  },
  {
    id: "alderney-business-college",
    name: "Alderney Business College",
    country: "United Kingdom",
    websites: ["https://alderneybusiness.ac.uk"],
    courseCount: 9,
    openIssueCount: 2,
    complianceRate: 86,
    lastScanOn: "2026-12-02",
    status: "active",
  },
  {
    id: "cromwell-design-school",
    name: "Cromwell Design School",
    country: "United Kingdom",
    websites: ["https://cromwelldesign.ac.uk", "https://international.cromwelldesign.ac.uk"],
    courseCount: 11,
    openIssueCount: 3,
    complianceRate: 81,
    lastScanOn: "2026-12-03",
    status: "active",
  },
  {
    id: "mercia-polytechnic",
    name: "Mercia Polytechnic",
    country: "United Kingdom",
    websites: [
      "https://merciapoly.ac.uk",
      "https://courses.merciapoly.ac.uk",
      "https://global.merciapoly.ac.uk",
    ],
    courseCount: 22,
    openIssueCount: 0,
    complianceRate: 98,
    lastScanOn: "2026-12-03",
    status: "active",
  },
  {
    id: "st-judes-college",
    name: "St. Jude's College",
    country: "Ireland",
    websites: ["https://stjudescollege.ie"],
    courseCount: 8,
    openIssueCount: 1,
    complianceRate: 94,
    lastScanOn: "2026-12-02",
    status: "active",
  },
  {
    id: "straits-maritime-academy",
    name: "Straits Maritime Academy",
    country: "Singapore",
    websites: ["https://straitsmaritime.edu.sg", "https://admissions.straitsmaritime.edu.sg"],
    courseCount: 12,
    openIssueCount: 1,
    complianceRate: 92,
    lastScanOn: "2026-12-01",
    status: "active",
  },
  {
    id: "klang-valley-institute",
    name: "Klang Valley Institute",
    country: "Malaysia",
    websites: ["https://klangvalley.edu.my"],
    courseCount: 6,
    openIssueCount: 2,
    complianceRate: 84,
    lastScanOn: "2026-11-24",
    status: "paused",
  },
  {
    id: "crescent-global-college",
    name: "Crescent Global College",
    country: "UAE",
    websites: ["https://crescentglobal.ac.ae"],
    courseCount: 5,
    openIssueCount: 0,
    complianceRate: 96,
    lastScanOn: "2026-10-12",
    status: "archived",
  },
  {
    id: "cotswold-school-of-management",
    name: "Cotswold School of Management",
    country: "United Kingdom",
    websites: ["https://cotswoldmanagement.ac.uk"],
    courseCount: 10,
    openIssueCount: 0,
    complianceRate: 97,
    lastScanOn: "2026-12-03",
    status: "active",
  },
  {
    id: "dublin-institute-of-commerce",
    name: "Dublin Institute of Commerce",
    country: "Ireland",
    websites: ["https://dublincommerce.ie", "https://postgrad.dublincommerce.ie"],
    courseCount: 13,
    openIssueCount: 1,
    complianceRate: 91,
    lastScanOn: "2026-12-02",
    status: "active",
  },
  {
    id: "marina-bay-school-of-finance",
    name: "Marina Bay School of Finance",
    country: "Singapore",
    websites: ["https://mbsf.edu.sg"],
    courseCount: 7,
    openIssueCount: 0,
    complianceRate: 99,
    lastScanOn: "2026-12-03",
    status: "active",
  },
  {
    id: "penang-college-of-engineering",
    name: "Penang College of Engineering",
    country: "Malaysia",
    websites: ["https://penangeng.edu.my", "https://apply.penangeng.edu.my"],
    courseCount: 15,
    openIssueCount: 0,
    complianceRate: 95,
    lastScanOn: "2026-12-01",
    status: "active",
  },
  {
    id: "al-noor-higher-academy",
    name: "Al-Noor Higher Academy",
    country: "UAE",
    websites: ["https://alnooracademy.ac.ae"],
    courseCount: 9,
    openIssueCount: 0,
    complianceRate: 93,
    lastScanOn: "2026-12-02",
    status: "active",
  },
  {
    id: "pacific-harbour-college",
    name: "Pacific Harbour College",
    country: "Australia",
    websites: ["https://pacificharbour.edu.au", "https://uk-degrees.pacificharbour.edu.au"],
    courseCount: 11,
    openIssueCount: 0,
    complianceRate: 96,
    lastScanOn: "2026-12-03",
    status: "active",
  },
  {
    id: "severn-applied-sciences",
    name: "Severn Applied Sciences College",
    country: "United Kingdom",
    websites: ["https://severnsciences.ac.uk"],
    courseCount: 8,
    openIssueCount: 0,
    complianceRate: 97,
    lastScanOn: "2026-12-02",
    status: "active",
  },
  {
    id: "galway-maritime-and-law",
    name: "Galway School of Law & Policy",
    country: "Ireland",
    websites: ["https://galwaylaw.ie"],
    courseCount: 6,
    openIssueCount: 0,
    complianceRate: 95,
    lastScanOn: "2026-12-01",
    status: "active",
  },
  {
    id: "orchard-technology-institute",
    name: "Orchard Technology Institute",
    country: "Singapore",
    websites: ["https://orchardtech.edu.sg"],
    courseCount: 10,
    openIssueCount: 0,
    complianceRate: 94,
    lastScanOn: "2026-12-03",
    status: "active",
  },
  {
    id: "selangor-creative-campus",
    name: "Selangor Creative Campus",
    country: "Malaysia",
    websites: ["https://selangorcreative.edu.my"],
    courseCount: 7,
    openIssueCount: 0,
    complianceRate: 91,
    lastScanOn: "2026-11-30",
    status: "active",
  },
  {
    id: "gulf-executive-college",
    name: "Gulf Executive College",
    country: "UAE",
    websites: ["https://gulfexec.ac.ae", "https://mba.gulfexec.ac.ae"],
    courseCount: 8,
    openIssueCount: 0,
    complianceRate: 92,
    lastScanOn: "2026-12-02",
    status: "active",
  },
  {
    id: "southern-cross-academic-centre",
    name: "Southern Cross Academic Centre",
    country: "Australia",
    websites: ["https://southerncrossac.edu.au"],
    courseCount: 9,
    openIssueCount: 0,
    complianceRate: 98,
    lastScanOn: "2026-12-03",
    status: "active",
  },
  {
    id: "wessex-health-institute",
    name: "Wessex Health Sciences Institute",
    country: "United Kingdom",
    websites: ["https://wessexhealth.ac.uk"],
    courseCount: 12,
    openIssueCount: 0,
    complianceRate: 96,
    lastScanOn: "2026-12-01",
    status: "active",
  },
  {
    id: "cork-business-academy",
    name: "Cork Business Academy",
    country: "Ireland",
    websites: ["https://corkbusiness.ie"],
    courseCount: 7,
    openIssueCount: 0,
    complianceRate: 90,
    lastScanOn: "2026-11-29",
    status: "active",
  },
  {
    id: "raffles-computing-school",
    name: "Raffles Computing School",
    country: "Singapore",
    websites: ["https://rafflescomputing.edu.sg"],
    courseCount: 11,
    openIssueCount: 0,
    complianceRate: 97,
    lastScanOn: "2026-12-03",
    status: "active",
  },
  {
    id: "melbourne-global-studies",
    name: "Melbourne Global Studies Institute",
    country: "Australia",
    websites: ["https://melbourneglobal.edu.au"],
    courseCount: 6,
    openIssueCount: 0,
    complianceRate: 88,
    lastScanOn: "2026-11-18",
    status: "paused",
  },
];

export const MOCK_APPROVED_COURSE_OPTIONS: ApprovedCourseSummary[] = [
  {
    id: "nb-comp-01",
    title: "BSc (Hons) Computing",
    code: "NB-COMP-01",
    feeSummary: "UK fee: £9,250",
  },
  {
    id: "nb-bus-04",
    title: "BA (Hons) Business Management",
    code: "NB-BUS-04",
    feeSummary: "UK fee: £9,250",
  },
  {
    id: "nb-mba-02",
    title: "MBA Global Leadership",
    code: "NB-MBA-02",
    feeSummary: "Fee: £16,500",
  },
  {
    id: "nb-des-03",
    title: "BA (Hons) Graphic Design",
    code: "NB-DES-03",
    feeSummary: "UK fee: £9,250",
  },
  {
    id: "nb-dat-05",
    title: "MSc Data Analytics",
    code: "NB-DAT-05",
    feeSummary: "Fee: £14,800",
  },
];

export const MOCK_RULE_SET_OPTIONS: MonitoringRuleSetSummary[] = [
  { id: "rule-fees", name: "Tuition Fees & Funding Schedules" },
  { id: "rule-branding", name: "Northbridge Branding & Crest Usage" },
  { id: "rule-claims", name: "Entry Requirements & Unauthorised Claims" },
];

export function findPartnerById(id: string): Partner | undefined {
  return MOCK_PARTNERS.find((p) => p.id === id);
}

/** Builds pre-populated 4-step form defaults when editing an existing partner. */
export function buildPartnerFormValues(partner: Partner): PartnerFormValues {
  const domain = partner.websites[0]?.replace(/^https?:\/\//, "").replace(/^www\./, "") ?? "partner.ac.uk";
  return {
    name: partner.name,
    country: partner.country === "UAE" ? "United Arab Emirates" : partner.country,
    partnershipType: "validated",
    agreementStartDate: "2025-09-01",
    agreementEndDate: "2028-08-31",
    primaryContact: {
      name: "Dr. Martin Gallagher",
      role: "Head of Academic Registry",
      email: `registry@${domain}`,
    },
    escalationContact: {
      name: "Claire Pemberton",
      role: "Deputy Principal",
      email: `principal.office@${domain}`,
    },
    websites: partner.websites.map((url, idx) => ({
      id: `site-${idx + 1}`,
      label: idx === 0 ? "Main Course Catalogue" : "International Admissions Portal",
      baseUrl: url,
      includePaths: idx === 0 ? "/courses/northbridge/*, /fees/uk-tuition" : "/apply/*, /international/*",
      excludePaths: "/news/*, /staff-directory",
      connection:
        idx === 0
          ? { status: "connected", httpStatus: 200, latencyMs: 142 }
          : { status: "untested" },
    })),
    approvedCourseIds: ["nb-comp-01", "nb-bus-04"],
    ruleSetIds: ["rule-fees", "rule-branding", "rule-claims"],
    scanFrequency: "daily",
  };
}

const BASE_ISSUE_TEMPLATES: Omit<PartnerIssueItem, "id">[] = [
  {
    summary: "BA Business tuition shown as £8,750 (approved: £9,250)",
    category: "Fees",
    severity: "high",
    status: "overdue",
    detectedOn: "2026-11-27",
  },
  {
    summary: 'Unapproved "Fast-Track Visa" badge on homepage',
    category: "Claim",
    severity: "high",
    status: "under_review",
    detectedOn: "2026-11-30",
  },
  {
    summary: "2024/25 Northbridge prospectus PDF still linked",
    category: "Outdated",
    severity: "medium",
    status: "under_review",
    detectedOn: "2026-12-01",
  },
  {
    summary: 'Missing "Validated by Northbridge" footer line',
    category: "Branding",
    severity: "medium",
    status: "new",
    detectedOn: "2026-12-02",
  },
  {
    summary: "BSc Data Science entry tariff listed as 104 (approved: 112)",
    category: "Entry",
    severity: "low",
    status: "new",
    detectedOn: "2026-12-03",
  },
];

/** Builds rich PartnerDetail data for any partner in MOCK_PARTNERS. */
export function getPartnerDetail(partnerId: string): PartnerDetail | undefined {
  const partner = findPartnerById(partnerId);
  if (!partner) return undefined;

  const primaryUrl = partner.websites[0] ?? "https://partner.ac.uk";
  const primaryDomain = primaryUrl.replace(/^https?:\/\//, "").replace(/^www\./, "");
  const score = partner.complianceRate;

  const trend = [
    { month: "Jul", score: Math.max(62, Math.min(99, score - 6)) },
    { month: "Aug", score: Math.max(62, Math.min(99, score - 8)) },
    { month: "Sep", score: Math.max(62, Math.min(99, score - 4)) },
    { month: "Oct", score: Math.max(62, Math.min(99, score - 2)) },
    { month: "Nov", score: Math.max(62, Math.min(99, score - 3)) },
    { month: "Dec", score },
  ];

  const openIssues: PartnerIssueItem[] = BASE_ISSUE_TEMPLATES.slice(
    0,
    Math.min(partner.openIssueCount, BASE_ISSUE_TEMPLATES.length),
  ).map((tpl, idx) => ({
    ...tpl,
    id: `ISS-${partner.id.slice(0, 3).toUpperCase()}-${420 + idx}`,
  }));

  const resolvedHistorical: PartnerIssueItem[] = [
    {
      id: `ISS-${partner.id.slice(0, 3).toUpperCase()}-418`,
      summary: "Outdated BSc Computing module list on course overview",
      category: "Course info",
      severity: "medium",
      status: "resolved",
      detectedOn: "2026-11-19",
    },
    {
      id: `ISS-${partner.id.slice(0, 3).toUpperCase()}-411`,
      summary: "Previous Northbridge crest displayed in admissions PDF",
      category: "Branding",
      severity: "low",
      status: "resolved",
      detectedOn: "2026-11-04",
    },
  ];

  const issues = [...openIssues, ...resolvedHistorical];

  return {
    ...partner,
    partnershipTypeLabel: "Validated Delivery",
    agreementStartDate: "2024-09-01",
    agreementEndDate: "2028-08-31",
    lastScanTime: "04:00 GMT",
    nextScanLabel:
      partner.status === "active"
        ? "04 Dec 2026, 04:00 GMT"
        : partner.status === "paused"
          ? "Paused"
          : "Inactive (archived)",
    primaryContact: {
      name: "Dr. Eleanor Shaw",
      role: "Academic Registrar",
      email: `e.shaw@${primaryDomain}`,
      phone: "+44 (0) 20 7946 0821",
    },
    escalationContact: {
      name: "Claire Pemberton",
      role: "Deputy Principal",
      email: `c.pemberton@${primaryDomain}`,
      phone: "+44 (0) 20 7946 0802",
    },
    websiteEntries: partner.websites.map((url, idx) => ({
      id: `site-${idx + 1}`,
      label:
        idx === 0
          ? "Main Course Catalogue"
          : idx === 1
            ? "International Admissions Portal"
            : "Global Partnerships Hub",
      baseUrl: url,
      includePaths: idx === 0 ? "/courses/northbridge/*, /fees/*" : "/apply/*, /international/*",
      excludePaths: "/news/*, /staff-directory",
      connection: { status: "connected", httpStatus: 200, latencyMs: 128 + idx * 19 },
    })),
    trend,
    issues,
    staffActions: [
      {
        id: "act-1",
        actor: "Hannah Vance",
        action: "logged follow-up",
        detail: `Emailed Dr. Eleanor Shaw regarding tuition fee and course copy review on ${primaryDomain}.`,
        timestamp: "03 Dec 2026, 09:15 GMT",
      },
      {
        id: "act-2",
        actor: "Marcus Reid",
        action: "resolved issue #418",
        detail: `Verified updated BSc Computing module list on ${primaryDomain}.`,
        timestamp: "02 Dec 2026, 16:40 GMT",
      },
      {
        id: "act-3",
        actor: "Priya Patel",
        action: "updated rule scope",
        detail: `Added 2026/27 UK tuition schedule to ${partner.name} monitoring rules.`,
        timestamp: "01 Dec 2026, 11:20 GMT",
      },
      {
        id: "act-4",
        actor: "Automated crawler",
        action: "completed scheduled sweep",
        detail: `Crawled 84 pages across ${partner.websites.length} ${partner.websites.length === 1 ? "domain" : "domains"} with zero HTTP errors.`,
        timestamp: "30 Nov 2026, 04:03 GMT",
      },
    ],
    scanHistory: [
      {
        id: "SCN-904",
        startedAt: "03 Dec 2026, 04:00 GMT",
        trigger: "Scheduled",
        pagesScanned: 84,
        issuesFound: partner.openIssueCount,
        duration: "2m 18s",
        status: "completed",
      },
      {
        id: "SCN-891",
        startedAt: "02 Dec 2026, 04:00 GMT",
        trigger: "Scheduled",
        pagesScanned: 84,
        issuesFound: partner.openIssueCount,
        duration: "2m 24s",
        status: "completed",
      },
      {
        id: "SCN-876",
        startedAt: "01 Dec 2026, 14:12 GMT",
        trigger: "Manual",
        pagesScanned: 82,
        issuesFound: Math.max(0, partner.openIssueCount - 1),
        duration: "2m 09s",
        status: "completed",
      },
      {
        id: "SCN-862",
        startedAt: "30 Nov 2026, 04:00 GMT",
        trigger: "Scheduled",
        pagesScanned: 79,
        issuesFound: Math.max(0, partner.openIssueCount - 1),
        duration: "2m 41s",
        status: "partial",
      },
    ],
    approvedCourses: [
      {
        id: "nb-comp-01",
        title: "BSc (Hons) Computing",
        code: "NB-COMP-01",
        approvedFee: "£9,250 / year",
        entryTariff: "112 UCAS points",
        deliveryMode: "Full-time, On-campus",
      },
      {
        id: "nb-bus-04",
        title: "BA (Hons) Business Management",
        code: "NB-BUS-04",
        approvedFee: "£9,250 / year",
        entryTariff: "104 UCAS points",
        deliveryMode: "Full-time / Part-time",
      },
      {
        id: "nb-mba-02",
        title: "MBA Global Leadership",
        code: "NB-MBA-02",
        approvedFee: "£16,500 total",
        entryTariff: "2:2 Hons + 2 yrs exp.",
        deliveryMode: "Blended",
      },
      {
        id: "nb-dat-05",
        title: "BSc (Hons) Data Science",
        code: "NB-DAT-05",
        approvedFee: "£9,250 / year",
        entryTariff: "112 UCAS points",
        deliveryMode: "Full-time, On-campus",
      },
    ],
    commitments: [
      {
        id: "com-1",
        area: "Validation attribution",
        requirement: 'Display "Validated by Northbridge University" in course page footers and prospectuses.',
        status: partner.openIssueCount >= 4 ? "attention" : "compliant",
      },
      {
        id: "com-2",
        area: "Crest & brand identity",
        requirement: "Use only the 2025 Northbridge University crest assets with minimum 24px clear space.",
        status: "compliant",
      },
      {
        id: "com-3",
        area: "Immigration & visa claims",
        requirement: "No guarantees regarding UK Student Visa outcomes or fast-track processing.",
        status: partner.openIssueCount >= 2 ? "attention" : "compliant",
      },
      {
        id: "com-4",
        area: "Tuition fee transparency",
        requirement: "Published UK and international tuition fees must match the current 2026/27 schedule.",
        status: partner.openIssueCount >= 1 ? "attention" : "compliant",
      },
    ],
  };
}
