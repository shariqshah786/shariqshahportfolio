export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://shariqshahportfolio.netlify.app";

export const profile = {
  name: "Shariq Shah",
  initials: "SS",
  title: "Shariq Shah — Full Stack Developer for Business Systems",
  roleLine: "Full Stack Developer & Back Office Operations",
  company: "Bluebell Interior Studio LLP",
  since: "April 2026",
  headline: "I build the systems businesses run on.",
  subheadline:
    "Full stack websites, ERPs, CRMs and workflow automation for teams tired of juggling spreadsheets and WhatsApp threads.",
  location: "Mira Road, Thane (Mumbai region), India",
  shortLocation: "Mira Road, Thane · India",
  availability: "Open to full-time roles & select freelance builds",
  description:
    "Portfolio of Shariq Shah, a full stack developer in Mira Road, Thane (Mumbai region) building real business systems with React, Next.js, Tailwind CSS and MongoDB.",
  email: "shariqshah9879@gmail.com",
  phoneDisplay: "+91 98704 65653",
  phoneHref: "tel:+919870465653",
  whatsappNumber: "919870465653",
  whatsappUrl:
    "https://wa.me/919870465653?text=Hi%20Shariq%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.",
  githubUrl: "https://github.com/shariqshah786",
  linkedinUrl: "https://www.linkedin.com/in/shariq-shah-921048208?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  resumeUrl: "/resume/Shariq_Shah_Resume.pdf",
  portrait: "/images/shariq-shah.jpg",
  keywords: [
    "Shariq Shah",
    "Full Stack Developer",
    "Next.js Developer Mumbai",
    "React Developer Thane",
    "Business Systems Developer",
    "ERP Developer India",
    "CRM Developer",
    "MongoDB",
    "Tailwind CSS",
    "AI Automation Freelance",
  ],
} as const;

export const navItems = [
  { id: "work", label: "Work", href: "/#work" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "services", label: "Services", href: "/#services" },
  { id: "contact", label: "Contact", href: "/#contact" },
] as const;

export const sideIndexItems = [
  { id: "top", index: "00", label: "Intro" },
  { id: "work", index: "01", label: "Selected Work" },
  { id: "projects", index: "02", label: "Personal" },
  { id: "skills", index: "03", label: "Skills" },
  { id: "experience", index: "04", label: "Experience" },
  { id: "services", index: "05", label: "Services" },
  { id: "contact", index: "06", label: "Contact" },
] as const;
