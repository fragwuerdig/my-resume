import { CVSection } from "@/components/CVSection";
import { CVSidebar, type CategorizedSkills } from "@/components/CVSidebar";
import { AutoPrintOnLoad, PrintCVButton, type Social } from "@/components/ui";
import { getSiteContent } from "@/lib/content";

type RawCategory = "language" | "framework" | "devops";
type SidebarCategory = keyof CategorizedSkills;

function parseSkill(rawSkill: string): { category: SidebarCategory; skill: string } | null {
  const value = rawSkill.trim();
  if (!value) return null;

  const prefixed = value.match(/^([a-zA-Z]+)\s*:\s*(.+)$/);
  if (!prefixed) {
    return { category: "techStack", skill: value };
  }

  const rawCategory = prefixed[1].toLowerCase() as RawCategory;
  const parsedSkill = prefixed[2].trim();
  if (!parsedSkill) return null;

  if (rawCategory === "language") return { category: "language", skill: parsedSkill };
  if (rawCategory === "devops") return { category: "devops", skill: parsedSkill };
  return { category: "techStack", skill: parsedSkill };
}

function prioritizeStationSkillsByCategory(
  sections: Array<{ stations: Array<{ skills: string[] }> }>
): CategorizedSkills {
  const counts = new Map<string, { category: SidebarCategory; count: number; firstSeen: number }>();
  let index = 0;

  for (const section of sections) {
    for (const station of section.stations) {
      for (const rawSkill of station.skills) {
        const parsed = parseSkill(rawSkill);
        if (!parsed) continue;

        const key = `${parsed.category}::${parsed.skill}`;
        const current = counts.get(key);
        if (current) {
          current.count += 1;
        } else {
          counts.set(key, { category: parsed.category, count: 1, firstSeen: index });
          index += 1;
        }
      }
    }
  }

  const sorted = [...counts.entries()]
    .sort((a, b) => {
      const left = a[1];
      const right = b[1];
      if (right.count !== left.count) return right.count - left.count;
      if (left.firstSeen !== right.firstSeen) return left.firstSeen - right.firstSeen;
      return a[0].localeCompare(b[0]);
    })
    .map(([key, meta]) => ({
      category: meta.category,
      skill: key.split("::")[1] ?? "",
    }))
    .filter((entry) => entry.skill);

  const grouped: CategorizedSkills = { language: [], techStack: [], devops: [] };
  for (const entry of sorted) {
    grouped[entry.category].push(entry.skill);
  }

  return grouped;
}

export default async function CVPage() {
  const content = await getSiteContent();

  const socials: Social[] = content.cv.sidebar.socials.map((social) => ({
    type: social.type,
    href: social.href,
    label: social.label,
  }));
  const skillsByCategory = prioritizeStationSkillsByCategory(content.cv.sections);

  return (
    <div className="card-lg relative overflow-hidden print:overflow-visible print:shadow-none print:rounded-none">
      <AutoPrintOnLoad />
      <PrintCVButton
        label={content.cv.printButtonLabel}
        iconOnly
        className="print-cv-trigger print:hidden absolute top-4 right-4 z-10"
      />

      <div className="block md:hidden print:block">
        <CVSidebar
          name={content.cv.sidebar.name}
          title={content.cv.sidebar.title}
          imageSrc={content.cv.sidebar.imageSrc}
          socials={socials}
          skillsTitle={content.cv.sidebar.skillsTitle}
          skillsByCategory={skillsByCategory}
          printProfile={content.cv.profile}
          className="rounded-t-2xl"
        />
      </div>

      <div className="flex flex-col md:flex-row print:block w-full">
        <div className="flex-1 bg-surface rounded-b-2xl md:rounded-l-2xl md:rounded-br-none">
          <div className="px-4 md:px-8 lg:px-12 pt-8 md:pt-12 pb-4 print:hidden">
            <h2 className="section-title">{content.cv.profile.title}</h2>
            <p className="text-body-sm leading-relaxed">{content.cv.profile.text}</p>
          </div>

          {content.cv.sections.map((section) => (
            <CVSection
              key={section.title}
              title={section.title}
              stations={section.stations}
              presentLabel={content.cv.presentLabel}
            />
          ))}
        </div>

        <div className="hidden md:block print:hidden w-[36%]">
          <CVSidebar
            name={content.cv.sidebar.name}
            title={content.cv.sidebar.title}
            imageSrc={content.cv.sidebar.imageSrc}
            socials={socials}
            skillsTitle={content.cv.sidebar.skillsTitle}
            skillsByCategory={skillsByCategory}
            printProfile={content.cv.profile}
            className="rounded-r-2xl h-full"
          />
        </div>
      </div>
    </div>
  );
}
