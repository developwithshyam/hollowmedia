import { SERVICES } from "./services";

export const SERVICE_CHOICES: string[] = [
  ...SERVICES.map((service) => service.name),
  "Something else",
];

export const BUDGET_CHOICES: string[] = [
  "Under 5,000",
  "5,000 – 15,000",
  "15,000 – 40,000",
  "40,000+",
];

export type ContactField =
  | "name"
  | "email"
  | "company"
  | "service"
  | "budget"
  | "message";

export type ContactErrors = Partial<Record<ContactField, string>>;

export type ContactValues = {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
  website: string;
};

export const EMPTY_CONTACT: ContactValues = {
  name: "",
  email: "",
  company: "",
  service: "",
  budget: "",
  message: "",
  website: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(raw: Record<string, unknown>): {
  values: ContactValues;
  errors: ContactErrors;
} {
  const pick = (key: string) =>
    typeof raw[key] === "string" ? (raw[key] as string).trim().slice(0, 20000) : "";

  const values: ContactValues = {
    name: pick("name"),
    email: pick("email"),
    company: pick("company"),
    service: pick("service"),
    budget: pick("budget"),
    message: pick("message"),
    website: pick("website"),
  };

  const errors: ContactErrors = {};

  if (!values.name) {
    errors.name = "Please add your name.";
  } else if (values.name.length > 120) {
    errors.name = "Please keep your name under 120 characters.";
  }

  if (!values.email) {
    errors.email = "Please add your email address.";
  } else if (!EMAIL_PATTERN.test(values.email) || values.email.length > 254) {
    errors.email = "Please enter a valid email address.";
  }

  if (values.company.length > 120) {
    errors.company = "Please keep the company name under 120 characters.";
  }

  if (!values.service) {
    errors.service = "Please choose the service you're interested in.";
  } else if (!SERVICE_CHOICES.includes(values.service)) {
    errors.service = "Please choose one of the listed services.";
  }

  if (values.budget && !BUDGET_CHOICES.includes(values.budget)) {
    errors.budget = "Please choose one of the listed budget ranges.";
  }

  if (!values.message) {
    errors.message = "Tell us a little about what you have in mind.";
  } else if (values.message.length < 10) {
    errors.message = "A little more detail helps — at least 10 characters.";
  } else if (values.message.length > 5000) {
    errors.message = "Please keep your message under 5,000 characters.";
  }

  return { values, errors };
}

type EnquiryContent = Pick<
  ContactValues,
  "name" | "email" | "company" | "service" | "budget" | "message"
>;

export function composeEnquiryText(values: EnquiryContent): string {
  const lines: string[] = [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
  ];
  if (values.company) lines.push(`Company: ${values.company}`);
  lines.push(`Service: ${values.service}`);
  if (values.budget) lines.push(`Budget: ${values.budget}`);
  lines.push("", "Message:", values.message);
  return lines.join("\n");
}

/**
 * Natural-language enquiry for WhatsApp, written in the visitor's voice:
 * "Hi, I am Asha. I am looking for Branding for Acme. ..."
 */
export function composeWhatsAppText(values: EnquiryContent): string {
  const name = values.name.trim();
  const company = values.company.trim();
  const budget = values.budget.trim();
  const lines: string[] = [
    `Hi, I am ${name}.`,
    `I am looking for ${values.service.trim()}${
      company ? ` for ${company}` : ""
    }.`,
  ];
  if (budget) lines.push(`My budget is ${budget}.`);
  lines.push("", values.message.trim(), "", `Email: ${values.email.trim()}`);
  return lines.join("\n");
}

/** `https://wa.me/<digits>?text=<message>` — works on desktop and mobile. */
export function whatsappHref(number: string, text?: string): string {
  const digits = number.replace(/\D/g, "");
  const base = `https://wa.me/${digits}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
