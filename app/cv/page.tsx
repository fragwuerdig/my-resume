import { CVSection } from "@/components/CVSection";
import { CVSidebar } from "@/components/CVSidebar";
import type { Social } from "@/components/ui";
import { getSiteContent } from "@/lib/content";

function prioritizeStationSkills(
  sections: Array<{ stations: Array<{ skills: string[] }> }>
): string[] {
  const counts = new Map<string, { count: number; firstSeen: number }>();
  let index = 0;

  for (const section of sections) {
    for (const station of section.stations) {
      for (const rawSkill of station.skills) {
        const skill = rawSkill.trim();
        if (!skill) continue;

        const current = counts.get(skill);
        if (current) {
          current.count += 1;
        } else {
          counts.set(skill, { count: 1, firstSeen: index });
          index += 1;
        }
      }
    }
  }

  return [...counts.entries()]
    .sort((a, b) => {
      if (b[1].count !== a[1].count) return b[1].count - a[1].count;
      if (a[1].firstSeen !== b[1].firstSeen) return a[1].firstSeen - b[1].firstSeen;
      return a[0].localeCompare(b[0]);
    })
    .map(([skill]) => skill);
}

export default async function CVPage() {
  const content = await getSiteContent();

  const socials: Social[] = content.cv.sidebar.socials.map((social) => ({
    type: social.type,
    href: social.href,
    label: social.label,
  }));
  const prioritizedSkills = prioritizeStationSkills(content.cv.sections);

  return (
    <div className="card-lg overflow-hidden">
      <div className="block md:hidden">
        <CVSidebar
          name={content.cv.sidebar.name}
          title={content.cv.sidebar.title}
          imageSrc={content.cv.sidebar.imageSrc}
          socials={socials}
          skillsTitle={content.cv.sidebar.skillsTitle}
          skills={prioritizedSkills}
          className="rounded-t-2xl"
        />
      </div>

      <div className="flex flex-col md:flex-row w-full">
        <div className="flex-1 bg-surface rounded-b-2xl md:rounded-l-2xl md:rounded-br-none">
          {content.cv.sections.map((section) => (
            <CVSection
              key={section.title}
              title={section.title}
              stations={section.stations}
              presentLabel={content.cv.presentLabel}
            />
          ))}
        </div>

        <div className="hidden md:block w-[36%]">
          <CVSidebar
            name={content.cv.sidebar.name}
            title={content.cv.sidebar.title}
            imageSrc={content.cv.sidebar.imageSrc}
            socials={socials}
            skillsTitle={content.cv.sidebar.skillsTitle}
            skills={prioritizedSkills}
            className="rounded-r-2xl h-full"
          />
        </div>
      </div>
    </div>
  );
}
