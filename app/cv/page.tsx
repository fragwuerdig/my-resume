import { CVSection } from "@/components/CVSection";
import { CVSidebar } from "@/components/CVSidebar";
import type { Social } from "@/components/ui";
import { getSiteContent } from "@/lib/content";

export default async function CVPage() {
  const content = await getSiteContent();

  const socials: Social[] = content.cv.sidebar.socials.map((social) => ({
    type: social.type,
    href: social.href,
    label: social.label,
  }));

  return (
    <div className="card-lg overflow-hidden">
      <div className="block md:hidden">
        <CVSidebar
          name={content.cv.sidebar.name}
          title={content.cv.sidebar.title}
          imageSrc={content.cv.sidebar.imageSrc}
          socials={socials}
          skillsTitle={content.cv.sidebar.skillsTitle}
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
            className="rounded-r-2xl h-full"
          />
        </div>
      </div>
    </div>
  );
}
