/**
 * Site-wide facts for Palmetto Electrician.
 *
 * Env-driven per playbook A4: unset values fall back to safe placeholders
 * or are hidden. The temporary 555 phone number is FICTIONAL (555-01xx range)
 * and MUST NEVER appear in JSON-LD schema or any structured data.
 */

export const site = {
  name: "Palmetto Electrician",
  shortName: "Palmetto Electrician",
  tagline: "Palmetto electricians who explain the problem before fixing it.",
  market: "Palmetto & Manatee County",
  stateAbbr: "FL",
  phoneDisplay: process.env.NEXT_PUBLIC_BUSINESS_PHONE || "(833) 588-3875",
  phoneE164: process.env.NEXT_PUBLIC_BUSINESS_PHONE_E164 || "+18335883875",
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "",
  hours: process.env.NEXT_PUBLIC_BUSINESS_HOURS || "",
  license: process.env.NEXT_PUBLIC_LICENSE_NUMBER || "",
  officeAddress: process.env.NEXT_PUBLIC_OFFICE_ADDRESS || "",
  emergency247: process.env.NEXT_PUBLIC_EMERGENCY_24_7 === "true",
  reviewUrl: process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL || "",
  profileUrl: process.env.NEXT_PUBLIC_GOOGLE_PROFILE_URL || "",
};

export const BRAND_PROMISE =
  "A clear written quote, an independent local electrician who explains the problem before starting work, and no surprise scope changes.";

export const DISCLOSURE =
  "Palmetto Electrician connects homeowners with independent local electricians. " +
  "The electricians who respond are independent businesses who perform the work, set their own prices, " +
  "and are responsible for their own licensing, certifications and insurance. " +
  "By requesting a quote, you agree your details may be shared with up to three electricians.";

export const TEMP_PHONE_NOTE =
  "Temporary placeholder number — replace with the LeadSmart number before launch.";
