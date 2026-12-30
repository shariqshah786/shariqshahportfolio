import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-bg py-12">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
        <div className="space-y-1.5">
          <p className="font-serif text-2xl tracking-tight text-fg">
            {profile.name}
          </p>
          <p className="text-sm text-fg-muted">
            {profile.shortLocation} · {profile.availability}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-fg-muted">
          <Link href="/#work" className="transition-colors hover:text-fg">
            Work
          </Link>
          <Link href="/#skills" className="transition-colors hover:text-fg">
            Skills
          </Link>
          <Link href="/#experience" className="transition-colors hover:text-fg">
            Experience
          </Link>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-fg"
          >
            GitHub
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-fg"
          >
            LinkedIn
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-xs font-medium text-fg transition-colors hover:border-border-strong hover:text-accent"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-[1280px] flex-col gap-2 border-t border-border/70 px-5 pt-6 text-xs text-fg-subtle sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
        <p>© {year} {profile.name}. Built with Next.js, TypeScript & Tailwind CSS.</p>
        <p className="font-mono">No templates. No fabricated metrics.</p>
      </div>
    </footer>
  );
}
