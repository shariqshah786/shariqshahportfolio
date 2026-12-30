import type { FeaturedProject, PersonalProject } from "@/types/portfolio";

export const featuredProjects: FeaturedProject[] = [
  {
    slug: "bluebell-fabrics",
    index: "01",
    title: "Bluebell Fabrics",
    subtitle: "Company website, e-catalogues & dealer network",
    category: "Web Platform · Team Project",
    year: "2026",
    roleLabel: "Team build · Full stack contributor",
    visibility: "public",
    liveUrl: "https://www.bluebellstudio.in/",
    summary:
      "Public storefront and dealer hub for a curtain and upholstery fabrics brand — with browsable fabric categories, e-catalogues, a dealer locator and dealer registration.",
    tags: ["Next.js", "React", "Tailwind CSS", "Dealer Portal"],
    heroImage: {
      src: "/projects/bluebell-fabrics.jpg",
      alt: "Bluebell Fabrics website homepage showing dark editorial hero, navigation for collections, curtains, upholstery, dealer locator and dealer login",
      caption: "Public homepage with collection navigation, fabric search, dealer locator and dealer login.",
      width: 1920,
      height: 911,
    },
    gallery: [
      {
        src: "/projects/bluebell-fabrics.jpg",
        alt: "Bluebell Fabrics website hero section",
        caption: "Editorial storefront showcasing curtain and upholstery collections for designers, retailers and homeowners.",
        width: 1920,
        height: 911,
      },
    ],
    caseStudy: {
      problem:
        "Bluebell Interior Studio needed a single public presence that presents curtain and upholstery collections cleanly, makes e-catalogues easy to find, and helps prospective dealers locate existing showrooms or register without back-and-forth calls.",
      whatWasBuilt: [
        "Structured fabric catalog navigation separating collections, curtains, upholstery and inspiration.",
        "Digital e-catalogue discovery and fabric search from the top navigation bar.",
        "Dealer locator and dealer registration workflow paired with a dealer login entry point.",
        "Responsive editorial layout tuned for homeowners, interior designers and furniture makers.",
      ],
      myContribution:
        "Built as part of the team at Bluebell Interior Studio LLP. Working alongside back-office operations gave direct visibility into how dealers and sales staff actually search for collections and follow up on registrations.",
      contributionNote:
        "Draft — confirm your exact feature ownership (e.g., pages, dealer form, catalogue UI, SEO or APIs) to make this section more specific.",
      stack: ["React", "Next.js", "Tailwind CSS"],
      stackNote: "Confirm full backend/hosting stack before publishing.",
      outcome:
        "Live in production at bluebellstudio.in as the company’s primary digital catalogue and dealer entry point.",
    },
  },
  {
    slug: "bluebell-erp",
    index: "02",
    title: "Bluebell ERP",
    subtitle: "Internal fabric inventory, orders & ledger system",
    category: "Internal ERP · Team Project",
    year: "2026",
    roleLabel: "Team build · Full stack & operations",
    visibility: "private",
    summary:
      "Internal operations software bringing fabric inventory, order tracking and customer ledgers into one place — replacing fragmented spreadsheets and manual follow-ups.",
    tags: ["React", "Next.js", "Tailwind CSS", "ERP"],
    heroImage: {
      src: "/projects/bluebell-erp.png",
      alt: "Bluebell Fabrics Enterprise ERP loading screen reading Syncing Live ERP Data — Loading fabrics, orders and customer ledgers",
      caption: "Private internal ERP application — loading screen shown until redacted dashboard captures are added.",
      width: 1920,
      height: 911,
      isSplashPlaceholder: true,
    },
    gallery: [
      {
        src: "/projects/bluebell-erp.png",
        alt: "Bluebell Fabrics Enterprise ERP startup view",
        caption: "Startup sync view for Bluebell Fabrics Enterprise ERP (internal system — live access restricted).",
        width: 1920,
        height: 911,
        isSplashPlaceholder: true,
      },
    ],
    caseStudy: {
      problem:
        "Managing fabric stock, incoming orders and customer ledgers across separate files creates slow reconciliations and makes it hard for back-office staff to answer stock or balance questions quickly.",
      whatWasBuilt: [
        "Centralised fabric inventory records connected to active orders.",
        "Order lifecycle tracking designed around day-to-day back-office workflows.",
        "Customer ledger views for tracking balances and transaction history in one interface.",
        "Live data sync flow designed for internal team access only.",
      ],
      myContribution:
        "Built as part of the team while actively working in Back Office Operations at Bluebell Interior Studio LLP — helping align screens, terminology and workflows with the real tasks staff perform every day.",
      contributionNote:
        "Draft — confirm your exact modules, API endpoints and database schema responsibilities.",
      stack: ["React", "Next.js", "Tailwind CSS"],
      stackNote: "Confirm backend/database stack (e.g., MongoDB, Node.js or REST APIs) before publishing.",
      outcome:
        "Private internal system used for ongoing company operations. Public demo link is intentionally withheld for data privacy.",
    },
  },
  {
    slug: "moonvolt-vdms",
    index: "03",
    title: "Moonvolt VDMS",
    subtitle: "Vehicle distribution management system & CRM",
    category: "CRM & Operations · Team Project",
    year: "2026",
    roleLabel: "Team build · Full stack contributor",
    visibility: "private",
    summary:
      "MongoDB-backed vehicle distribution management system and CRM structured to keep distribution workflows, leads and operational records inside one system.",
    tags: ["React", "Next.js", "MongoDB", "CRM"],
    heroImage: {
      src: "/projects/moonvolt-vdms.png",
      alt: "MoonVolt VDMS Vehicle Distribution Management System startup screen connecting to real-time MongoDB engine",
      caption: "Private VDMS & CRM application — startup screen shown until redacted dashboard captures are added.",
      width: 1920,
      height: 911,
      isSplashPlaceholder: true,
    },
    gallery: [
      {
        src: "/projects/moonvolt-vdms.png",
        alt: "MoonVolt VDMS initialization interface",
        caption: "Initialization screen showing connection to the MongoDB backend (internal system — live access restricted).",
        width: 1920,
        height: 911,
        isSplashPlaceholder: true,
      },
    ],
    caseStudy: {
      problem:
        "Vehicle distribution teams coordinate leads, allocations and status updates across many touchpoints. Without a unified CRM and distribution system, records fall out of sync and reporting slows down.",
      whatWasBuilt: [
        "Dedicated vehicle distribution management workspace backed by MongoDB.",
        "CRM workflow structure for tracking enquiries and distribution status.",
        "Real-time MongoDB-connected application shell built for internal operational teams.",
      ],
      myContribution:
        "Contributed as part of the development team on the Moonvolt VDMS platform.",
      contributionNote:
        "Draft — fill in your exact contribution (UI views, MongoDB models, CRUD flows, auth or deployment).",
      stack: ["React", "Next.js", "Tailwind CSS", "MongoDB"],
      stackNote: "Confirm any additional auth, API or hosting tools used.",
      outcome:
        "Private operational system. Screenshots only — no public link shared to protect internal business data.",
    },
  },
  {
    slug: "moon-technology",
    index: "04",
    title: "Moon Technology",
    subtitle: "Website for a custom software & automation studio",
    category: "Studio Website · Team Project",
    year: "2026",
    roleLabel: "Team build · Frontend & UX contributor",
    visibility: "public",
    liveUrl: "https://moontechnology.vercel.app/",
    summary:
      "Marketing site for a custom software and business automation studio, featuring service and industry sections, a before/after workflow comparison and a multi-step enquiry form.",
    tags: ["Next.js", "React", "Tailwind CSS", "Multi-step Form"],
    heroImage: {
      src: "/projects/moon-technology.jpg",
      alt: "Moon Technology homepage showing headline We turn business problems into digital systems with dark grid background and subtle system status cards",
      caption: "Homepage hero pairing editorial positioning with interactive workflow status visuals.",
      width: 1920,
      height: 911,
    },
    gallery: [
      {
        src: "/projects/moon-technology.jpg",
        alt: "Moon Technology hero section",
        caption: "Dark studio hero with service navigation, amber call-to-action and subtle grid motif.",
        width: 1920,
        height: 911,
      },
    ],
    caseStudy: {
      problem:
        "Custom software studios need to explain complex systems — inventory, CRM, accounting and automation — in plain language that business owners recognize immediately, and guide qualified visitors toward a structured enquiry.",
      whatWasBuilt: [
        "Service and industry sections tailored to businesses moving off spreadsheets and manual calls.",
        "Interactive before/after comparison illustrating manual workflows versus connected software.",
        "Multi-step project enquiry form capturing clearer context before the first call.",
      ],
      myContribution:
        "Built collaboratively with the team. Note: all business figures and example data shown on the Moon Technology website belong to that studio and are not claimed as my personal metrics.",
      contributionNote:
        "Draft — confirm which sections, interactions or form flows you owned personally.",
      stack: ["React", "Next.js", "Tailwind CSS"],
      stackNote: "Confirm form backend and animation library used in that repo.",
      outcome:
        "Live public site at moontechnology.vercel.app presenting the studio’s services and enquiry flow.",
    },
  },
];

export const personalProjects: PersonalProject[] = [
  {
    slug: "moonchill",
    title: "MoonChill",
    tagline: "OTT & deals platform for the Indian market",
    summary:
      "Subscription platform with phone-based authentication, OTP verification, Razorpay payment checkout and MongoDB-backed subscription management.",
    year: "2025",
    liveUrl: "https://moonchill.in/",
    image: {
      src: "/projects/moonchill.png",
      alt: "MoonChill OTT and deals platform screenshot",
      caption: "MoonChill web app built for Indian OTT subscriptions and bundled deals.",
      width: 1440,
      height: 900,
    },
    tags: ["Next.js", "React", "MongoDB", "Clerk", "Razorpay", "Twilio", "Tailwind CSS"],
  },
  {
    slug: "dreamjob",
    title: "DreamJob",
    tagline: "Role-based job portal platform",
    summary:
      "Separate experiences for job seekers and employers with Clerk authentication, Supabase real-time data, job filtering, search and an admin panel.",
    year: "2025",
    liveUrl: "https://nextjobs-six.vercel.app/home",
    image: {
      src: "/projects/dreamjob.png",
      alt: "DreamJob job portal platform screenshot",
      caption: "DreamJob interface connecting job seekers and employers with application tracking.",
      width: 1440,
      height: 900,
    },
    tags: ["React", "Next.js", "Supabase", "Clerk", "Tailwind CSS"],
  },
  {
    slug: "chat-ai",
    title: "Chat AI",
    tagline: "Conversational AI web app",
    summary:
      "Minimal responsive chat interface built around the Gemini API for fast prompt-and-response interactions in the browser.",
    year: "2024",
    liveUrl: "https://chatbotg.netlify.app",
    image: {
      src: "/projects/chat-ai.png",
      alt: "Chat AI interface screenshot powered by Gemini API",
      caption: "Lightweight conversational UI powered by React, Tailwind CSS and Gemini API.",
      width: 1200,
      height: 750,
    },
    tags: ["React", "Tailwind CSS", "Gemini API"],
  },
];

export function getFeaturedProjectBySlug(slug: string) {
  return featuredProjects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const index = featuredProjects.findIndex((project) => project.slug === slug);
  if (index === -1) return { prev: null, next: null };
  const next = featuredProjects[(index + 1) % featuredProjects.length];
  const prev =
    featuredProjects[(index - 1 + featuredProjects.length) % featuredProjects.length];
  return { prev, next };
}
