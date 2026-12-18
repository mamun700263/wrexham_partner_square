"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { useToast } from "@/components/ui/Toast";
import { cn } from "@/lib/utils/cn";
import { formatDate } from "@/lib/utils/format";
import type {
  ApprovedCourseSummary,
  MonitoringRuleSetSummary,
  PartnerFormValues,
  PartnerWebsiteDraft,
  PartnershipType,
  ScanFrequency,
} from "@/types";

type StepId = 1 | 2 | 3 | 4;

const STEPS: { id: StepId; title: string; subtitle: string }[] = [
  { id: 1, title: "Organisation", subtitle: "Details & dates" },
  { id: 2, title: "Contacts", subtitle: "Primary & escalation" },
  { id: 3, title: "Websites", subtitle: "URLs & crawl scope" },
  { id: 4, title: "Courses & rules", subtitle: "Scope & frequency" },
];

const COUNTRIES = [
  "United Kingdom",
  "Ireland",
  "Singapore",
  "Malaysia",
  "United Arab Emirates",
  "Australia",
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INPUT_BASE =
  "w-full rounded-md border bg-surface-container-lowest px-3 py-2 font-body text-body-md text-on-surface placeholder:text-outline transition-colors duration-state-change focus:border-accent focus:ring-1 focus:ring-accent focus:outline-none";

const INPUT_SM_BASE =
  "w-full rounded-md border bg-surface-container-lowest px-3 py-1.5 font-body text-body-sm text-on-surface placeholder:text-outline transition-colors duration-state-change focus:border-accent focus:ring-1 focus:ring-accent focus:outline-none";

const DEFAULT_CREATE_VALUES: PartnerFormValues = {
  name: "",
  country: "United Kingdom",
  partnershipType: "",
  agreementStartDate: "2026-09-01",
  agreementEndDate: "2029-08-31",
  primaryContact: { name: "", role: "", email: "" },
  escalationContact: { name: "", role: "", email: "" },
  websites: [
    {
      id: "site-1",
      label: "Main Course Catalogue",
      baseUrl: "",
      includePaths: "/courses/northbridge/*, /fees/uk-tuition",
      excludePaths: "/news/*, /staff-directory",
      connection: { status: "untested" },
    },
  ],
  approvedCourseIds: ["nb-comp-01", "nb-bus-04"],
  ruleSetIds: ["rule-fees", "rule-branding", "rule-claims"],
  scanFrequency: "daily",
};

type FormErrors = Record<string, string>;

function validateStep(step: StepId, values: PartnerFormValues): FormErrors {
  const errors: FormErrors = {};

  if (step === 1) {
    if (!values.name.trim()) {
      errors.name = "Enter the partner organisation's legal name.";
    }
    if (!values.country) {
      errors.country = "Select a jurisdiction.";
    }
    if (!values.partnershipType) {
      errors.partnershipType = "Select a Northbridge partnership classification before continuing.";
    }
    if (!values.agreementStartDate) {
      errors.agreementStartDate = "Select an agreement start date.";
    }
    if (!values.agreementEndDate) {
      errors.agreementEndDate = "Select an agreement end date.";
    } else if (values.agreementStartDate && values.agreementEndDate <= values.agreementStartDate) {
      errors.agreementEndDate = `Agreement end date must be later than the start date (${formatDate(values.agreementStartDate)}).`;
    }
  }

  if (step === 2) {
    if (!values.primaryContact.name.trim()) {
      errors.primaryName = "Enter the primary contact's full name.";
    }
    if (!values.primaryContact.role.trim()) {
      errors.primaryRole = "Enter the primary contact's role or title.";
    }
    if (!EMAIL_RE.test(values.primaryContact.email.trim())) {
      errors.primaryEmail = "Enter a valid institutional email address.";
    }
    if (!values.escalationContact.name.trim()) {
      errors.escName = "Enter the escalation contact's full name.";
    }
    if (!values.escalationContact.role.trim()) {
      errors.escRole = "Enter the escalation contact's role or title.";
    }
    if (!EMAIL_RE.test(values.escalationContact.email.trim())) {
      errors.escEmail = "Enter a valid institutional email address.";
    }
  }

  if (step === 3) {
    values.websites.forEach((site) => {
      if (!site.label.trim()) {
        errors[`site-label-${site.id}`] = "Enter a label for this website.";
      }
      if (!site.baseUrl.trim()) {
        errors[`site-url-${site.id}`] = "Enter a valid https:// base URL.";
      } else {
        try {
          const parsed = new URL(site.baseUrl.trim());
          if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
            errors[`site-url-${site.id}`] = "Base URL must begin with http:// or https://.";
          }
        } catch {
          errors[`site-url-${site.id}`] = "Enter a valid base URL (e.g. https://www.partner.ac.uk).";
        }
      }
    });
  }

  if (step === 4) {
    if (values.approvedCourseIds.length === 0) {
      errors.approvedCourses = "Select at least one approved Northbridge course.";
    }
    if (values.ruleSetIds.length === 0) {
      errors.ruleSets = "Select at least one monitoring rule set.";
    }
  }

  return errors;
}

function FieldError({ id, message }: { id?: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="inline-flex items-center gap-1 font-body text-body-sm text-status-red-text">
      <Icon name="error" className="shrink-0 text-title-md" />
      <span>{message}</span>
    </p>
  );
}

type PartnerFormWizardProps = {
  mode: "create" | "edit";
  partnerId?: string;
  initialValues?: PartnerFormValues;
  courses: ApprovedCourseSummary[];
  ruleSets: MonitoringRuleSetSummary[];
};

export function PartnerFormWizard({
  mode,
  partnerId,
  initialValues,
  courses,
  ruleSets,
}: PartnerFormWizardProps) {
  const router = useRouter();
  const { showToast } = useToast();

  const [step, setStep] = useState<StepId>(1);
  const [completedSteps, setCompletedSteps] = useState<Set<StepId>>(() =>
    mode === "edit" ? new Set<StepId>([1, 2, 3, 4]) : new Set<StepId>(),
  );
  const [values, setValues] = useState<PartnerFormValues>(initialValues ?? DEFAULT_CREATE_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});

  function clearError(key: string) {
    if (!errors[key]) return;
    setErrors((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  function updateWebsite(id: string, patch: Partial<PartnerWebsiteDraft>) {
    setValues((prev) => ({
      ...prev,
      websites: prev.websites.map((w) => (w.id === id ? { ...w, ...patch } : w)),
    }));
  }

  function addWebsite() {
    const nextNum = values.websites.length + 1;
    const newSite: PartnerWebsiteDraft = {
      id: `site-${Date.now()}`,
      label: "",
      baseUrl: "",
      includePaths: "",
      excludePaths: "",
      connection: { status: "untested" },
    };
    setValues((prev) => ({ ...prev, websites: [...prev.websites, newSite] }));
    showToast(`Added website entry #${nextNum}`);
  }

  function removeWebsite(id: string) {
    if (values.websites.length <= 1) return;
    setValues((prev) => ({ ...prev, websites: prev.websites.filter((w) => w.id !== id) }));
    clearError(`site-label-${id}`);
    clearError(`site-url-${id}`);
  }

  function testConnection(site: PartnerWebsiteDraft) {
    const trimmed = site.baseUrl.trim();
    let parsed: URL;
    try {
      parsed = new URL(trimmed);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
        throw new Error("Invalid protocol");
      }
    } catch {
      setErrors((prev) => ({
        ...prev,
        [`site-url-${site.id}`]: "Enter a valid base URL before testing connectivity.",
      }));
      return;
    }

    clearError(`site-url-${site.id}`);
    updateWebsite(site.id, { connection: { status: "testing" } });

    // Simulated connectivity check until the crawler test endpoint is connected.
    const simulateBlocked =
      parsed.hostname.startsWith("apply.") || parsed.hostname.includes("blocked");

    setTimeout(() => {
      if (simulateBlocked) {
        updateWebsite(site.id, {
          connection: {
            status: "failed",
            httpStatus: 403,
            reason:
              "Crawler user-agent was blocked by partner firewall. Ask the partner IT contact to allowlist Northbridge Compliance Bot.",
          },
        });
        showToast("Connection test failed: 403 Forbidden (WAF blocked crawler)");
      } else {
        const latencyMs = 118 + Math.floor(Math.random() * 64);
        updateWebsite(site.id, {
          connection: { status: "connected", httpStatus: 200, latencyMs },
        });
        showToast(`Tested ${trimmed}: 200 OK`);
      }
    }, 350);
  }

  function toggleSelection(field: "approvedCourseIds" | "ruleSetIds", itemId: string) {
    setValues((prev) => {
      const exists = prev[field].includes(itemId);
      const nextList = exists ? prev[field].filter((x) => x !== itemId) : [...prev[field], itemId];
      return { ...prev, [field]: nextList };
    });
    clearError(field === "approvedCourseIds" ? "approvedCourses" : "ruleSets");
  }

  function handleContinue() {
    const stepErrors = validateStep(step, values);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    setCompletedSteps((prev) => new Set(prev).add(step));

    if (step < 4) {
      setStep((step + 1) as StepId);
      return;
    }

    // Final submit: verify all prior steps are also valid.
    for (const checkStep of [1, 2, 3, 4] as StepId[]) {
      const checkErrors = validateStep(checkStep, values);
      if (Object.keys(checkErrors).length > 0) {
        setStep(checkStep);
        setErrors(checkErrors);
        showToast(`Please complete required fields in Step ${checkStep}`);
        return;
      }
    }

    if (mode === "edit") {
      showToast(`${values.name} updated`);
      router.push(partnerId ? `/partners/${partnerId}` : "/partners");
    } else {
      showToast(`${values.name} created and initial scan queued`);
      router.push("/partners");
    }
  }

  function handleBack() {
    if (step > 1) {
      setErrors({});
      setStep((step - 1) as StepId);
    }
  }

  function goToStep(target: StepId) {
    setErrors({});
    setStep(target);
  }

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-gutter-lg">
      {/* Progress Stepper */}
      <nav
        aria-label={mode === "edit" ? "Edit partner steps" : "Add partner steps"}
        className="rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-md shadow-sm"
      >
        <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => {
            const isActive = step === s.id;
            const isCompleted = completedSteps.has(s.id) && !isActive;
            return (
              <li key={s.id}>
                <button
                  type="button"
                  aria-current={isActive ? "step" : undefined}
                  onClick={() => goToStep(s.id)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-md border p-2 text-left transition-colors duration-state-change",
                    isActive
                      ? "border-status-blue-border bg-accent-container"
                      : "border-transparent hover:bg-surface-container-low",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-label text-label-md tabular-nums",
                      isActive
                        ? "bg-accent text-on-accent"
                        : isCompleted
                          ? "border border-status-green-border bg-status-green-bg text-status-green-text"
                          : "bg-surface-container-low text-on-surface-variant",
                    )}
                  >
                    {isCompleted ? <Icon name="check" className="text-title-md" /> : s.id}
                  </span>
                  <span className="min-w-0">
                    <span
                      className={cn(
                        "block truncate font-label text-label-md",
                        isActive ? "text-on-accent-container" : "text-on-surface",
                      )}
                    >
                      {s.title}
                    </span>
                    <span className="block truncate font-body text-body-sm text-on-surface-variant">
                      {s.subtitle}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Form Card */}
      <section className="overflow-hidden rounded-md border border-outline-variant bg-surface-container-lowest shadow-sm">
        {/* STEP 1: Organisation */}
        {step === 1 && (
          <div className="flex flex-col gap-6 p-gutter-lg">
            <header className="flex flex-col gap-1 border-b border-outline-variant pb-4">
              <h2 className="font-headline text-headline-md text-on-surface">
                Step 1: Organisation details
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                Enter the partner institution&apos;s legal name, jurisdiction, and agreement term.
              </p>
            </header>

            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
              <div className="flex flex-col gap-1.5 md:col-span-2">
                <label htmlFor="org-name" className="font-label text-label-md text-on-surface">
                  Organisation name <span className="text-status-red-text">*</span>
                </label>
                <input
                  id="org-name"
                  type="text"
                  placeholder="e.g. Severn Valley Business School"
                  value={values.name}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "org-name-error" : undefined}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, name: e.target.value }));
                    clearError("name");
                  }}
                  className={cn(
                    INPUT_BASE,
                    errors.name ? "border-status-red-border" : "border-outline-variant",
                  )}
                />
                <FieldError id="org-name-error" message={errors.name} />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="org-country" className="font-label text-label-md text-on-surface">
                  Country <span className="text-status-red-text">*</span>
                </label>
                <div className="relative">
                  <select
                    id="org-country"
                    value={values.country}
                    aria-invalid={Boolean(errors.country)}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, country: e.target.value }));
                      clearError("country");
                    }}
                    className={cn(
                      INPUT_BASE,
                      "appearance-none pr-9",
                      errors.country ? "border-status-red-border" : "border-outline-variant",
                    )}
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <Icon
                    name="expand_more"
                    className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-title-md text-on-surface-variant"
                  />
                </div>
                <FieldError message={errors.country} />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="partnership-type" className="font-label text-label-md text-on-surface">
                  Partnership type <span className="text-status-red-text">*</span>
                </label>
                <div className="relative">
                  <select
                    id="partnership-type"
                    value={values.partnershipType}
                    aria-invalid={Boolean(errors.partnershipType)}
                    aria-describedby={errors.partnershipType ? "partnership-type-error" : undefined}
                    onChange={(e) => {
                      setValues((prev) => ({
                        ...prev,
                        partnershipType: e.target.value as PartnershipType,
                      }));
                      clearError("partnershipType");
                    }}
                    className={cn(
                      INPUT_BASE,
                      "appearance-none pr-9",
                      errors.partnershipType ? "border-status-red-border" : "border-outline-variant",
                    )}
                  >
                    <option value="">Select partnership type...</option>
                    <option value="validated">Validated Delivery Partner</option>
                    <option value="franchise">Franchise Provision</option>
                    <option value="articulation">Articulation &amp; Progression</option>
                    <option value="study-centre">Overseas Study Centre</option>
                  </select>
                  <Icon
                    name="expand_more"
                    className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-title-md text-on-surface-variant"
                  />
                </div>
                <FieldError id="partnership-type-error" message={errors.partnershipType} />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="agreement-start" className="font-label text-label-md text-on-surface">
                  Agreement start date <span className="text-status-red-text">*</span>
                </label>
                <input
                  id="agreement-start"
                  type="date"
                  value={values.agreementStartDate}
                  aria-invalid={Boolean(errors.agreementStartDate)}
                  onChange={(e) => {
                    const nextStart = e.target.value;
                    setValues((prev) => ({ ...prev, agreementStartDate: nextStart }));
                    clearError("agreementStartDate");
                    if (values.agreementEndDate && nextStart && values.agreementEndDate > nextStart) {
                      clearError("agreementEndDate");
                    }
                  }}
                  className={cn(
                    INPUT_BASE,
                    "tabular-nums",
                    errors.agreementStartDate ? "border-status-red-border" : "border-outline-variant",
                  )}
                />
                <FieldError message={errors.agreementStartDate} />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="agreement-end" className="font-label text-label-md text-on-surface">
                  Agreement end date <span className="text-status-red-text">*</span>
                </label>
                <input
                  id="agreement-end"
                  type="date"
                  value={values.agreementEndDate}
                  aria-invalid={Boolean(errors.agreementEndDate)}
                  aria-describedby={errors.agreementEndDate ? "agreement-end-error" : undefined}
                  onChange={(e) => {
                    const nextEnd = e.target.value;
                    setValues((prev) => ({ ...prev, agreementEndDate: nextEnd }));
                    if (values.agreementStartDate && nextEnd && nextEnd <= values.agreementStartDate) {
                      setErrors((prev) => ({
                        ...prev,
                        agreementEndDate: `Agreement end date must be later than the start date (${formatDate(values.agreementStartDate)}).`,
                      }));
                    } else {
                      clearError("agreementEndDate");
                    }
                  }}
                  className={cn(
                    INPUT_BASE,
                    "tabular-nums",
                    errors.agreementEndDate ? "border-status-red-border" : "border-outline-variant",
                  )}
                />
                <FieldError id="agreement-end-error" message={errors.agreementEndDate} />
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Contacts */}
        {step === 2 && (
          <div className="flex flex-col gap-6 p-gutter-lg">
            <header className="flex flex-col gap-1 border-b border-outline-variant pb-4">
              <h2 className="font-headline text-headline-md text-on-surface">
                Step 2: Partner contacts
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                Specify who receives initial discrepancy notices and who handles overdue escalations.
              </p>
            </header>

            {/* Primary Contact */}
            <div className="flex flex-col gap-4 rounded-md border border-outline-variant bg-surface p-gutter-md">
              <h3 className="font-title text-title-md text-on-surface">Primary contact</h3>
              <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="primary-name" className="font-label text-label-md text-on-surface">
                    Full name <span className="text-status-red-text">*</span>
                  </label>
                  <input
                    id="primary-name"
                    type="text"
                    placeholder="e.g. Dr. Martin Gallagher"
                    value={values.primaryContact.name}
                    aria-invalid={Boolean(errors.primaryName)}
                    onChange={(e) => {
                      setValues((prev) => ({
                        ...prev,
                        primaryContact: { ...prev.primaryContact, name: e.target.value },
                      }));
                      clearError("primaryName");
                    }}
                    className={cn(
                      INPUT_SM_BASE,
                      "py-2",
                      errors.primaryName ? "border-status-red-border" : "border-outline-variant",
                    )}
                  />
                  <FieldError message={errors.primaryName} />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="primary-role" className="font-label text-label-md text-on-surface">
                    Role / title <span className="text-status-red-text">*</span>
                  </label>
                  <input
                    id="primary-role"
                    type="text"
                    placeholder="e.g. Head of Academic Registry"
                    value={values.primaryContact.role}
                    aria-invalid={Boolean(errors.primaryRole)}
                    onChange={(e) => {
                      setValues((prev) => ({
                        ...prev,
                        primaryContact: { ...prev.primaryContact, role: e.target.value },
                      }));
                      clearError("primaryRole");
                    }}
                    className={cn(
                      INPUT_SM_BASE,
                      "py-2",
                      errors.primaryRole ? "border-status-red-border" : "border-outline-variant",
                    )}
                  />
                  <FieldError message={errors.primaryRole} />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="primary-email" className="font-label text-label-md text-on-surface">
                    Email address <span className="text-status-red-text">*</span>
                  </label>
                  <input
                    id="primary-email"
                    type="email"
                    placeholder="name@partner.ac.uk"
                    value={values.primaryContact.email}
                    aria-invalid={Boolean(errors.primaryEmail)}
                    onChange={(e) => {
                      setValues((prev) => ({
                        ...prev,
                        primaryContact: { ...prev.primaryContact, email: e.target.value },
                      }));
                      clearError("primaryEmail");
                    }}
                    className={cn(
                      INPUT_SM_BASE,
                      "py-2",
                      errors.primaryEmail ? "border-status-red-border" : "border-outline-variant",
                    )}
                  />
                  <FieldError message={errors.primaryEmail} />
                </div>
              </div>
            </div>

            {/* Escalation Contact */}
            <div className="flex flex-col gap-4 rounded-md border border-outline-variant bg-surface p-gutter-md">
              <h3 className="font-title text-title-md text-on-surface">Escalation contact</h3>
              <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="esc-name" className="font-label text-label-md text-on-surface">
                    Full name <span className="text-status-red-text">*</span>
                  </label>
                  <input
                    id="esc-name"
                    type="text"
                    placeholder="e.g. Claire Pemberton"
                    value={values.escalationContact.name}
                    aria-invalid={Boolean(errors.escName)}
                    onChange={(e) => {
                      setValues((prev) => ({
                        ...prev,
                        escalationContact: { ...prev.escalationContact, name: e.target.value },
                      }));
                      clearError("escName");
                    }}
                    className={cn(
                      INPUT_SM_BASE,
                      "py-2",
                      errors.escName ? "border-status-red-border" : "border-outline-variant",
                    )}
                  />
                  <FieldError message={errors.escName} />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="esc-role" className="font-label text-label-md text-on-surface">
                    Role / title <span className="text-status-red-text">*</span>
                  </label>
                  <input
                    id="esc-role"
                    type="text"
                    placeholder="e.g. Deputy Principal"
                    value={values.escalationContact.role}
                    aria-invalid={Boolean(errors.escRole)}
                    onChange={(e) => {
                      setValues((prev) => ({
                        ...prev,
                        escalationContact: { ...prev.escalationContact, role: e.target.value },
                      }));
                      clearError("escRole");
                    }}
                    className={cn(
                      INPUT_SM_BASE,
                      "py-2",
                      errors.escRole ? "border-status-red-border" : "border-outline-variant",
                    )}
                  />
                  <FieldError message={errors.escRole} />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="esc-email" className="font-label text-label-md text-on-surface">
                    Email address <span className="text-status-red-text">*</span>
                  </label>
                  <input
                    id="esc-email"
                    type="email"
                    placeholder="principal@partner.ac.uk"
                    value={values.escalationContact.email}
                    aria-invalid={Boolean(errors.escEmail)}
                    onChange={(e) => {
                      setValues((prev) => ({
                        ...prev,
                        escalationContact: { ...prev.escalationContact, email: e.target.value },
                      }));
                      clearError("escEmail");
                    }}
                    className={cn(
                      INPUT_SM_BASE,
                      "py-2",
                      errors.escEmail ? "border-status-red-border" : "border-outline-variant",
                    )}
                  />
                  <FieldError message={errors.escEmail} />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: Websites */}
        {step === 3 && (
          <div className="flex flex-col gap-6 p-gutter-lg">
            <header className="flex flex-wrap items-center justify-between gap-4 border-b border-outline-variant pb-4">
              <div className="flex flex-col gap-1">
                <h2 className="font-headline text-headline-md text-on-surface">
                  Step 3: Monitored websites
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Add partner domains, define include/exclude paths, and verify crawler connectivity.
                </p>
              </div>
              <Button variant="secondary" icon="add" className="px-3 py-1.5 text-label-md" onClick={addWebsite}>
                Add website
              </Button>
            </header>

            <div className="flex flex-col gap-gutter-md">
              {values.websites.map((site, idx) => {
                const isFailed = site.connection.status === "failed";
                const isConnected = site.connection.status === "connected";
                const isTesting = site.connection.status === "testing";
                const labelError = errors[`site-label-${site.id}`];
                const urlError = errors[`site-url-${site.id}`];

                return (
                  <div
                    key={site.id}
                    className={cn(
                      "flex flex-col gap-4 rounded-md border bg-surface p-gutter-md",
                      isFailed ? "border-status-red-border" : "border-outline-variant",
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="font-title text-title-md text-on-surface">
                        Website #{idx + 1}
                        {site.label.trim() ? ` — ${site.label.trim()}` : ""}
                      </span>

                      <div className="flex flex-wrap items-center gap-2">
                        {isConnected && site.connection.status === "connected" && (
                          <span
                            role="status"
                            className="inline-flex items-center gap-1.5 rounded-full border border-status-green-border bg-status-green-bg px-2.5 py-0.5 font-label text-label-md text-status-green-text tabular-nums"
                          >
                            <Icon name="check_circle" className="text-label-md" />
                            Connected · {site.connection.httpStatus} OK ({site.connection.latencyMs} ms)
                          </span>
                        )}
                        {isFailed && site.connection.status === "failed" && (
                          <span
                            role="status"
                            className="inline-flex items-center gap-1.5 rounded-full border border-status-red-border bg-status-red-bg px-2.5 py-0.5 font-label text-label-md text-status-red-text tabular-nums"
                          >
                            <Icon name="error" className="text-label-md" />
                            Connection failed · {site.connection.httpStatus} Forbidden
                          </span>
                        )}
                        {isTesting && (
                          <span
                            role="status"
                            className="inline-flex items-center gap-1.5 rounded-full border border-status-blue-border bg-status-blue-bg px-2.5 py-0.5 font-label text-label-md text-status-blue-text"
                          >
                            <Icon name="sync" className="text-label-md" />
                            Testing connection...
                          </span>
                        )}

                        <button
                          type="button"
                          disabled={isTesting}
                          onClick={() => testConnection(site)}
                          className="rounded-md border border-outline-variant bg-surface-container-lowest px-3 py-1 font-label text-label-md text-on-surface transition-colors duration-state-change hover:bg-surface-container-low disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          Test connection
                        </button>

                        {values.websites.length > 1 && (
                          <button
                            type="button"
                            title="Remove website"
                            aria-label={`Remove website #${idx + 1}`}
                            onClick={() => removeWebsite(site.id)}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-on-surface-variant transition-colors duration-state-change hover:bg-surface-container-low hover:text-status-red-text"
                          >
                            <Icon name="delete" className="text-title-md" />
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor={`site-label-${site.id}`}
                          className="font-label text-label-md text-on-surface"
                        >
                          Label <span className="text-status-red-text">*</span>
                        </label>
                        <input
                          id={`site-label-${site.id}`}
                          type="text"
                          placeholder="e.g. Main Course Catalogue"
                          value={site.label}
                          aria-invalid={Boolean(labelError)}
                          onChange={(e) => {
                            updateWebsite(site.id, { label: e.target.value });
                            clearError(`site-label-${site.id}`);
                          }}
                          className={cn(
                            INPUT_SM_BASE,
                            labelError ? "border-status-red-border" : "border-outline-variant",
                          )}
                        />
                        <FieldError message={labelError} />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor={`site-url-${site.id}`}
                          className="font-label text-label-md text-on-surface"
                        >
                          Base URL <span className="text-status-red-text">*</span>
                        </label>
                        <input
                          id={`site-url-${site.id}`}
                          type="url"
                          placeholder="https://www.partner.ac.uk"
                          value={site.baseUrl}
                          aria-invalid={Boolean(urlError) || isFailed}
                          onChange={(e) => {
                            updateWebsite(site.id, {
                              baseUrl: e.target.value,
                              connection: { status: "untested" },
                            });
                            clearError(`site-url-${site.id}`);
                          }}
                          className={cn(
                            INPUT_SM_BASE,
                            urlError || isFailed ? "border-status-red-border" : "border-outline-variant",
                          )}
                        />
                        <FieldError message={urlError} />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor={`site-inc-${site.id}`}
                          className="font-label text-label-md text-on-surface"
                        >
                          Pages to include
                        </label>
                        <input
                          id={`site-inc-${site.id}`}
                          type="text"
                          placeholder="/courses/northbridge/*, /fees/uk-tuition"
                          value={site.includePaths}
                          onChange={(e) => updateWebsite(site.id, { includePaths: e.target.value })}
                          className={cn(INPUT_SM_BASE, "border-outline-variant")}
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor={`site-exc-${site.id}`}
                          className="font-label text-label-md text-on-surface"
                        >
                          Pages to exclude
                        </label>
                        <input
                          id={`site-exc-${site.id}`}
                          type="text"
                          placeholder="/news/*, /staff-directory"
                          value={site.excludePaths}
                          onChange={(e) => updateWebsite(site.id, { excludePaths: e.target.value })}
                          className={cn(INPUT_SM_BASE, "border-outline-variant")}
                        />
                      </div>
                    </div>

                    {isFailed && site.connection.status === "failed" && (
                      <p className="font-body text-body-sm text-status-red-text">
                        {site.connection.reason}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 4: Courses and rules */}
        {step === 4 && (
          <div className="flex flex-col gap-6 p-gutter-lg">
            <header className="flex flex-col gap-1 border-b border-outline-variant pb-4">
              <h2 className="font-headline text-headline-md text-on-surface">
                Step 4: Approved courses &amp; monitoring rules
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                Select the Northbridge courses this partner is authorised to advertise, applicable
                rule sets, and scan schedule.
              </p>
            </header>

            <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
              {/* Approved Courses */}
              <div className="flex flex-col gap-3">
                <h3 className="font-title text-title-md text-on-surface">Approved courses</h3>
                <div className="flex flex-col gap-2">
                  {courses.map((course) => {
                    const checked = values.approvedCourseIds.includes(course.id);
                    return (
                      <label
                        key={course.id}
                        className={cn(
                          "flex cursor-pointer items-start gap-2.5 rounded-md border p-3 transition-colors duration-state-change",
                          checked
                            ? "border-status-blue-border bg-accent-container/40"
                            : "border-outline-variant bg-surface hover:bg-surface-container-low/60",
                        )}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleSelection("approvedCourseIds", course.id)}
                          className="mt-0.5 h-4 w-4 rounded-sm border-outline-variant accent-accent"
                        />
                        <span>
                          <span className="block font-label text-label-md text-on-surface">
                            {course.title}
                          </span>
                          <span className="block font-body text-body-sm text-on-surface-variant tabular-nums">
                            {course.feeSummary} · Code: {course.code}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
                <FieldError message={errors.approvedCourses} />
              </div>

              {/* Monitoring Rule Sets + Scan Frequency */}
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-3">
                  <h3 className="font-title text-title-md text-on-surface">Monitoring rule sets</h3>
                  <div className="flex flex-col gap-2">
                    {ruleSets.map((rs) => {
                      const checked = values.ruleSetIds.includes(rs.id);
                      return (
                        <label
                          key={rs.id}
                          className={cn(
                            "flex cursor-pointer items-center gap-2.5 rounded-md border p-2.5 transition-colors duration-state-change",
                            checked
                              ? "border-status-blue-border bg-accent-container/40"
                              : "border-outline-variant bg-surface hover:bg-surface-container-low/60",
                          )}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleSelection("ruleSetIds", rs.id)}
                            className="h-4 w-4 rounded-sm border-outline-variant accent-accent"
                          />
                          <span className="font-body text-body-sm text-on-surface">{rs.name}</span>
                        </label>
                      );
                    })}
                  </div>
                  <FieldError message={errors.ruleSets} />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="scan-frequency" className="font-label text-label-md text-on-surface">
                    Automated scan frequency
                  </label>
                  <div className="relative">
                    <select
                      id="scan-frequency"
                      value={values.scanFrequency}
                      onChange={(e) =>
                        setValues((prev) => ({
                          ...prev,
                          scanFrequency: e.target.value as ScanFrequency,
                        }))
                      }
                      className={cn(INPUT_BASE, "appearance-none border-outline-variant pr-9")}
                    >
                      <option value="daily">Daily (04:00 GMT)</option>
                      <option value="weekly">Weekly (Monday 04:00 GMT)</option>
                      <option value="fortnightly">Fortnightly</option>
                    </select>
                    <Icon
                      name="expand_more"
                      className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-title-md text-on-surface-variant"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Shared Wizard Footer */}
        <footer className="flex items-center justify-between gap-4 border-t border-outline-variant bg-surface px-gutter-lg py-4">
          <Button variant="secondary" disabled={step === 1} onClick={handleBack}>
            Back
          </Button>

          <div className="flex items-center gap-3">
            <Button variant="secondary" onClick={() => showToast("Partner draft saved")}>
              Save draft
            </Button>
            <Button onClick={handleContinue}>
              {step === 4 ? (mode === "edit" ? "Save changes" : "Create partner") : "Continue"}
            </Button>
          </div>
        </footer>
      </section>
    </div>
  );
}
