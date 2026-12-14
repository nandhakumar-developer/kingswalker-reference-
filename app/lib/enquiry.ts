import { divisions } from "./company";

export const serviceOptions = [...divisions.map(d => ({ id: d.id as string, title: d.title })), { id: "general", title: "General Business Enquiry" }, { id: "multiple", title: "Multiple Services" }];
export const enquiryTypes = ["Product Supply", "Manufacturing", "Distribution Partnership", "Import & Export", "Logistics", "General Partnership"];

export const fields = [
  { key: "name", label: "Full name", auto: "name", type: "text", min: 2, max: 100, placeholder: "Your full name" },
  { key: "company", label: "Company name", auto: "organization", type: "text", min: 2, max: 150, placeholder: "Your company" },
  { key: "email", label: "Business email", auto: "email", type: "email", min: 4, max: 254, placeholder: "name@company.com" },
  { key: "phone", label: "Phone number with country code", auto: "tel", type: "tel", min: 8, max: 24, placeholder: "+ country code and number" },
  { key: "country", label: "Country", auto: "country-name", type: "text", min: 2, max: 80, placeholder: "Your country" },
] as const;

export function validateEnquiry(raw: unknown) {
  const source = raw && typeof raw === "object" ? raw as Record<string, unknown> : {};
  const read = (key: string) => typeof source[key] === "string" ? source[key].normalize("NFC").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim() : "";
  const values = { name: read("name"), company: read("company"), email: read("email").toLowerCase(), phone: read("phone"), country: read("country"), service: read("service"), type: read("type"), requirements: read("requirements"), consent: source.consent === true };
  const errors: Record<string, string> = {};
  for (const field of fields) {
    const value = values[field.key];
    if (value.length < field.min || value.length > field.max || /[\r\n\t]/.test(value)) errors[field.key] = `Enter ${field.label.toLowerCase()} (${field.min}–${field.max} characters).`;
  }
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(values.email)) errors.email = "Enter a valid business email address.";
  if (!/^\+[1-9]\d{6,14}$/.test(values.phone.replace(/[ ().-]/g, ""))) errors.phone = "Start with + and include the country code and phone number.";
  if (!serviceOptions.some(d => d.id === values.service)) errors.service = "Choose a business division.";
  if (!enquiryTypes.includes(values.type)) errors.type = "Choose an enquiry type.";
  if (values.requirements.length < 20 || values.requirements.length > 3000) errors.requirements = "Describe your requirements in 20–3,000 characters.";
  if (!values.consent) errors.consent = "Consent is required to process your enquiry.";
  return { values, errors };
}
