import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui";
import { getSiteContent } from "@/lib/content";

interface ProjectCardProps {
  project: {
    title: string;
    description: string;
    tags: string[];
    imageUrl?: string;
    githubUrl?: string;
    liveUrl?: string;
  };
  codeLabel: string;
  liveDemoLabel: string;
}

function ProjectCard({ project, codeLabel, liveDemoLabel }: ProjectCardProps) {
  return (
    <article className="group card overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <div className="h-48 bg-surface-alt flex items-center justify-center overflow-hidden">
        {project.imageUrl ? (
          <Image
            src={project.imageUrl}
            alt={`${project.title} preview`}
            width={640}
            height={360}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="text-text-muted">
            <svg className="w-16 h-16 opacity-30" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-heading-4 mb-2 group-hover:text-accent transition-colors">{project.title}</h3>
        <p className="text-body-sm mb-4 line-clamp-3">{project.description}</p>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
        </div>

        <div className="flex items-center gap-4 pt-4 border-t border-border">
          {project.githubUrl && (
            <Link
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-text-secondary hover:text-accent transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
              {codeLabel}
            </Link>
          )}
          {project.liveUrl && (
            <Link
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-text-secondary hover:text-accent transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              {liveDemoLabel}
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

export default async function ProjectsPage() {
  const content = await getSiteContent();
  const githubProfile = (content.shared?.socials ?? []).find((social) => social.type === "github")?.href;

  return (
    <div className="card-lg">
      <section className="px-6 py-12 md:px-12 md:py-16">
        <h1 className="text-heading-1 mb-2">{content.projects.title}</h1>
        <p className="text-body-sm mb-10 max-w-xl">{content.projects.intro}</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {content.projects.projects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
              codeLabel={content.projects.codeLabel}
              liveDemoLabel={content.projects.liveDemoLabel}
            />
          ))}
        </div>

        {githubProfile && (
          <div className="mt-12 text-center">
            <p className="text-caption mb-4">{content.projects.moreProjectsText}</p>
            <Link
              href={githubProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
              {content.projects.moreProjectsLabel}
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
