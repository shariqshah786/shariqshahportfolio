import { profile, SITE_URL } from "@/data/profile";

export function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: SITE_URL,
    image: `${SITE_URL}${profile.portrait}`,
    jobTitle: profile.roleLine,
    worksFor: {
      "@type": "Organization",
      name: profile.company,
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Tilak Maharashtra Vidyapeeth",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mira Road, Thane",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    email: `mailto:${profile.email}`,
    telephone: profile.phoneDisplay,
    sameAs: [profile.githubUrl, profile.linkedinUrl],
    knowsAbout: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "MongoDB",
      "ERP Systems",
      "CRM Systems",
      "AI Automation",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
