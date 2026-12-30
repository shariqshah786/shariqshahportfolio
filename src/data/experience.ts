import type { ExperienceItem } from "@/types/portfolio";

export const experienceItems: ExperienceItem[] = [
  {
    id: "bluebell",
    type: "work",
    role: "Full Stack Developer & Back Office Operations",
    organization: "Bluebell Interior Studio LLP",
    location: "Mumbai region, India",
    period: "April 2026 — Present",
    summary:
      "Working across both software development and daily back-office operations — building and supporting the digital tools behind a curtain and upholstery fabrics business.",
    highlights: [
      "Contributed to the Bluebell Fabrics company website (e-catalogues, categories, dealer locator and registration).",
      "Part of the team behind Bluebell ERP covering fabric inventory, orders and customer ledgers.",
      "Use firsthand back-office feedback to simplify screens, cut repetitive steps and design flows staff actually adopt.",
    ],
  },
  {
    id: "freelance",
    type: "work",
    role: "Freelance Software Developer",
    organization: "Self-Employed · AI Automation & Web",
    location: "Mumbai, India",
    period: "February 2024 — June 2025",
    summary:
      "Delivered custom web builds, WordPress sites, React/Next.js frontends, AI automation workflows and social media marketing support for independent clients.",
    highlights: [
      "Built responsive React, Next.js and WordPress websites focused on usability and search visibility.",
      "Shipped personal full-stack products including MoonChill (MongoDB, Clerk, Razorpay, Twilio) and DreamJob (Supabase, Clerk).",
      "Combined technical builds with practical freelance automation and digital marketing execution.",
    ],
  },
  {
    id: "education",
    type: "education",
    role: "Bachelor of Computer Applications (BCA)",
    organization: "Tilak Maharashtra Vidyapeeth",
    location: "India",
    period: "2022 — 2024",
    summary:
      "Undergraduate degree in computer applications covering programming fundamentals, web development and database systems.",
    highlights: [
      "Certifications: Technology Job Simulation (Deloitte), Web Development (Udemy), Frontend Development (oneRoadmap).",
    ],
  },
];

export const operationsInsight = {
  eyebrow: "Why back office experience matters",
  headline: "Software fails when it only makes sense in a slide deck.",
  body: "Sitting inside daily back-office operations shows you where stock lookups stall, where dealers get confused, and why teams quietly fall back to Excel or WhatsApp. I carry those lessons straight into the interfaces, forms and data models I build — fewer clicks, clearer states, and systems people willingly use.",
};
