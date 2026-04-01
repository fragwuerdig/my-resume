import { CVSection } from "@/components/CVSection";
import { CVSidebar } from "@/components/CVSidebar";
import { AutoPrintOnLoad, PrintCVButton, type Social } from "@/components/ui";
import { getSiteContent } from "@/lib/content";
import { rankCvSkillsByCategory } from "@/lib/cvSkills";

export default async function CVPage() {
  const content = await getSiteContent();

  const socials: Social[] = (content.shared?.socials ?? [])
    .filter((social) => social.showInCv !== false)
    .map((social) => ({
    type: social.type,
    href: social.href,
    label: social.label,
  }));
  const skillsByCategory = rankCvSkillsByCategory(content.cv.sections);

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

          {content.cv.sections.map((section, index) => (
            <CVSection
              key={section.title}
              title={section.title}
              stations={section.stations}
              presentLabel={content.cv.presentLabel}
              printBreakBefore={index > 0}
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
