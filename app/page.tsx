import Image from "next/image";
import { Button } from "@/components/ui";
import { getSiteContent } from "@/lib/content";

export default async function Home() {
  const hasProfileImage = false;
  const content = await getSiteContent();

  return (
    <div className="card-lg">
      <section className="px-6 py-12 md:px-12 md:py-20">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <div className="relative w-40 h-40 md:w-56 md:h-56 shrink-0">
            {hasProfileImage ? (
              <Image
                src="/profile.jpg"
                alt={content.home.heroName}
                fill
                className="profile-image"
                priority
              />
            ) : (
              <div className="w-full h-full rounded-full bg-surface-alt flex items-center justify-center border-4 border-surface shadow-card">
                <span className="text-5xl md:text-6xl font-bold text-accent">
                  {content.home.heroName.slice(0, 1)}
                </span>
              </div>
            )}
          </div>

          <div className="text-center md:text-left">
            <p className="text-caption uppercase tracking-widest mb-2">{content.home.heroGreeting}</p>
            <h1 className="text-heading-1 mb-4">
              {content.home.heroHeadlinePrefix} <span className="text-accent">{content.home.heroName}</span>
            </h1>
            <p className="text-body text-text-secondary max-w-xl mb-8">{content.home.heroSummary}</p>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Button href="/projects" variant="primary">
                {content.home.ctas.projects}
              </Button>
              <Button href="/contact" variant="secondary">
                {content.home.ctas.contact}
              </Button>
              <Button href="/cv/download" variant="ghost">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                {content.home.ctas.cvDownload}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-12 md:px-12 border-t border-border">
        <h2 className="section-title">{content.home.about.title}</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-heading-4 mb-3">{content.home.about.backgroundTitle}</h3>
            <p className="text-body-sm leading-relaxed">{content.home.about.backgroundBody}</p>
          </div>
          <div>
            <h3 className="text-heading-4 mb-3">{content.home.about.focusTitle}</h3>
            <p className="text-body-sm leading-relaxed">{content.home.about.focusBody}</p>
          </div>
        </div>
      </section>

      <section className="px-6 py-12 md:px-12 border-t border-border bg-surface-alt rounded-b-2xl">
        <h2 className="section-title">{content.home.technologiesTitle}</h2>
        <div className="flex flex-wrap gap-3">
          {content.home.skills.map((skill) => (
            <span key={skill} className="badge">
              {skill}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
