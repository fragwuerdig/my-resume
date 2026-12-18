import deContent from "@/content/de.json";
import enContent from "@/content/en.json";
import { markdownFiles } from "@/lib/markdown.generated";
import { getCurrentLocale, type Locale } from "@/lib/i18n";

export type SocialType = "github" | "x" | "telegram" | "linkedin" | "email";

export interface SiteContent {
  shared: {
    socials: Array<{
      type: SocialType;
      href: string;
      label?: string;
      showInCv?: boolean;
      showInContact?: boolean;
    }>;
  };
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
    profileImageSrc?: string;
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
    skills?: string[];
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
    introWithoutForm: string;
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
    locationTitle: string;
    location: string;
    availabilityTitle: string;
    availabilityBody: string;
  };
  privacyPolicy: {
    markdownPath: string;
  };
  impressum: {
    markdownPath: string;
  };
}

const CONTENT_FILES: Record<Locale, unknown> = { de: deContent, en: enContent };

type LegacyContent = SiteContent & {
  shared?: SiteContent["shared"];
  cv?: SiteContent["cv"] & {
    sidebar?: SiteContent["cv"]["sidebar"] & {
      socials?: Array<{ type: SocialType; href: string; label?: string }>;
    };
  };
  contact?: SiteContent["contact"] & {
    directLinks?: Array<{ type: SocialType; href: string; label?: string }>;
  };
};

function normalizeSharedSocials(content: LegacyContent): SiteContent {
  if (content.shared?.socials) {
    return content as SiteContent;
  }

  const socials = new Map<string, { type: SocialType; href: string; label?: string; showInCv?: boolean; showInContact?: boolean }>();
  const cvSocials = content.cv?.sidebar?.socials ?? [];
  const contactSocials = content.contact?.directLinks ?? [];

  for (const social of cvSocials) {
    if (!social?.type || !social?.href || social.type === "email") continue;
    socials.set(social.type, {
      type: social.type,
      href: social.href,
      label: social.label,
      showInCv: true,
      showInContact: false,
    });
  }

  for (const social of contactSocials) {
    if (!social?.type || !social?.href || social.type === "email") continue;
    const existing = socials.get(social.type);
    if (existing) {
      existing.href = existing.href || social.href;
      existing.label = existing.label || social.label;
      existing.showInContact = true;
      continue;
    }

    socials.set(social.type, {
      type: social.type,
      href: social.href,
      label: social.label,
      showInCv: false,
      showInContact: true,
    });
  }

  return {
    ...content,
    shared: {
      socials: [...socials.values()],
    },
  } as SiteContent;
}

async function loadContentFile(locale: Locale): Promise<SiteContent> {
  // Deep-copy so callers can't mutate the shared module-level object.
  const parsed = structuredClone(CONTENT_FILES[locale]) as LegacyContent;
  return normalizeSharedSocials(parsed);
}

export async function getSiteContent(locale?: Locale): Promise<SiteContent> {
  if (locale) {
    return loadContentFile(locale);
  }

  const activeLocale = await getCurrentLocale();
  return loadContentFile(activeLocale);
}

export function getMarkdownContent(markdownPath: string): string {
  const markdown = markdownFiles[markdownPath];
  if (markdown === undefined) {
    throw new Error(`Unknown markdown file: ${markdownPath}`);
  }
  return markdown;
}
