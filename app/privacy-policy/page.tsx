import { promises as fs } from "node:fs";
import path from "node:path";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getSiteContent } from "@/lib/content";

async function loadMarkdownFromContent(markdownPath: string): Promise<string> {
  const contentRoot = path.join(process.cwd(), "content");
  const resolvedPath = path.resolve(contentRoot, markdownPath);
  if (!resolvedPath.startsWith(contentRoot + path.sep)) {
    throw new Error(`Invalid markdown path: ${markdownPath}`);
  }
  return fs.readFile(resolvedPath, "utf8");
}

export default async function PrivacyPolicyPage() {
  const content = await getSiteContent();
  const markdown = await loadMarkdownFromContent(content.privacyPolicy.markdownPath);

  return (
    <div className="card-lg">
      <section className="px-6 py-12 md:px-12 md:py-16">
        <article className="text-text-secondary">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              h1: ({ children }) => (
                <h1 className="text-heading-1 text-text-primary mb-6">{children}</h1>
              ),
              h2: ({ children }) => (
                <h2 className="text-heading-4 text-text-primary mt-10 mb-3">{children}</h2>
              ),
              p: ({ children }) => <p className="mb-3 leading-relaxed">{children}</p>,
              ul: ({ children }) => <ul className="list-disc pl-6 mb-3 space-y-1">{children}</ul>,
              ol: ({ children }) => <ol className="list-decimal pl-6 mb-3 space-y-1">{children}</ol>,
              li: ({ children }) => <li>{children}</li>,
              strong: ({ children }) => <strong className="text-text-primary font-semibold">{children}</strong>,
              a: ({ children, href }) => (
                <a href={href} className="text-accent hover:text-accent-hover underline">
                  {children}
                </a>
              ),
            }}
          >
            {markdown}
          </ReactMarkdown>
        </article>
      </section>
    </div>
  );
}
