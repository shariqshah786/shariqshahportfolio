import type { ServiceItem } from "@/types/portfolio";

export const services: ServiceItem[] = [
  {
    id: "business-websites",
    index: "01",
    title: "Business websites",
    summary:
      "Fast, credible marketing sites and digital catalogues designed to turn visitors into real enquiries or dealer sign-ups.",
    deliverables: [
      "Product & e-catalogue structures",
      "Dealer locators & multi-step enquiry forms",
      "Responsive Next.js builds with SEO foundations",
    ],
  },
  {
    id: "erp-inventory",
    index: "02",
    title: "ERP & inventory systems",
    summary:
      "Focused internal tools for tracking stock, orders and customer ledgers without fighting rigid off-the-shelf software.",
    deliverables: [
      "Stock & SKU management screens",
      "Order lifecycle & ledger views",
      "Role-aware internal workflows",
    ],
  },
  {
    id: "crm-dashboards",
    index: "03",
    title: "CRM & dashboards",
    summary:
      "Practical lead tracking, distribution views and clean admin dashboards connected directly to your database.",
    deliverables: [
      "MongoDB or Supabase data models",
      "Search, filters & status pipelines",
      "Authentication & admin panels",
    ],
  },
  {
    id: "automation",
    index: "04",
    title: "Automation",
    summary:
      "Lightweight AI and workflow automation that connects your forms, notifications, emails and repetitive daily tasks.",
    deliverables: [
      "Gemini API & AI-assisted workflows",
      "Email, OTP & payment integrations",
      "Manual-to-digital process handoffs",
    ],
  },
];
