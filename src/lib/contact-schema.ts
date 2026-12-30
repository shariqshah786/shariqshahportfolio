import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100, "Name is too long."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email is too long."),
  projectType: z
    .enum([
      "Business website",
      "ERP or inventory system",
      "CRM or dashboard",
      "Automation & integrations",
      "Full-time role",
      "Other",
    ])
    .default("Business website"),
  message: z
    .string()
    .trim()
    .min(12, "Tell me a bit more about what you need (at least 12 characters).")
    .max(2500, "Message is too long (max 2,500 characters)."),
  /** Honeypot field — real users never see or fill this. */
  companyWebsite: z.string().max(200).optional().default(""),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
