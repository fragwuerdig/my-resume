import { promises as fs } from "node:fs";
import path from "node:path";
import { getCurrentLocale, type Locale } from "@/lib/i18n";

export type SocialType = "github" | "x" | "telegram" | "linkedin" | "email";

export interface SiteContent {
  layout: {
    navLinks: Array<{ href: string; display: string }>;
    footer: {
      rightsReserved: string;
      links: Array<{ href: string; label: string }>;
    };
  };
  home: {
    heroGreeting: string;
    heroHeadlinePrefix: string;
    heroName: string;
    heroSummary: string;
    ctas: {
      projects: string;
      contact: string;
      cvDownload: string;
    };
    about: {
      title: string;
      backgroundTitle: string;
      backgroundBody: string;
      focusTitle: string;
      focusBody: string;
    };
    technologiesTitle: string;
    skills: string[];
  };
  cv: {
    presentLabel: string;
    printButtonLabel: string;
    profile: {
      title: string;
      text: string;
    };
    sidebar: {
      name: string;
      title: string;
      imageSrc?: string;
      skillsTitle: string;
      socials: Array<{
        type: SocialType;
        href: string;
        label?: string;
      }>;
    };
    sections: Array<{
      title: string;
      stations: Array<{
        title: string;
        where: string;
        from: string;
        to?: string;
        bullets: string[];
        skills: string[];
      }>;
    }>;
  };
  projects: {
    title: string;
    intro: string;
    codeLabel: string;
    liveDemoLabel: string;
    moreProjectsText: string;
    moreProjectsLabel: string;
    moreProjectsUrl: string;
    projects: Array<{
      title: string;
      description: string;
      tags: string[];
      imageUrl?: string;
      githubUrl?: string;
      liveUrl?: string;
    }>;
  };
  contact: {
    title: string;
    intro: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitLabel: string;
    };
    directContactTitle: string;
    directLinks: Array<{
      type: "email" | "github" | "linkedin";
      href: string;
      label: string;
    }>;
    locationTitle: string;
    location: string;
    availabilityTitle: string;
    availabilityBody: string;
  };
}

const CONTENT_DIR = path.join(process.cwd(), "content");

async function loadContentFile(locale: Locale): Promise<SiteContent> {
  const file = path.join(CONTENT_DIR, `${locale}.json`);
  const raw = await fs.readFile(file, "utf-8");
  return JSON.parse(raw) as SiteContent;
}

export async function getSiteContent(locale?: Locale): Promise<SiteContent> {
  if (locale) {
    return loadContentFile(locale);
  }

  const activeLocale = await getCurrentLocale();
  return loadContentFile(activeLocale);
}
