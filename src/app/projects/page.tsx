import SubpageLayout from "@/components/layout/SubpageLayout";
import PageCaption from "@/components/PageCaption";
import content from "../../../content/projects.json";

export const metadata = {
  title: "Research & Projects | Batuhan Yeltekin",
};

type Item = {
  title: string;
  context: string;
  tldr: string;
  accepted?: string;
  abstract?: string;
  poster?: { label: string; href: string };
  links: { label: string; href: string }[];
};

const sections: { heading: string; items: Item[] }[] = [
  { heading: "research", items: content.research },
  { heading: "projects", items: content.projects },
];

export default function ProjectsPage() {
  return (
    <SubpageLayout currentPath="projects">
      <section aria-labelledby="projects-heading" className="py-8 sm:py-14">
        <div className="mb-8 text-center">
          <PageCaption id="projects-heading" text="research & projects" />
        </div>

        {sections.map(({ heading, items }) => (
          <section key={heading} aria-labelledby={`${heading}-heading`} className="mx-auto mb-12 w-full max-w-2xl last:mb-0">
            <h2
              id={`${heading}-heading`}
              className="mb-2 font-mono text-sm uppercase tracking-widest text-[var(--color-muted)]"
            >
              {heading}
            </h2>
            <ol className="divide-y divide-white/10 border-y border-white/10">
              {items.map((project) => (
                <li key={project.title} className="py-6">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                    <div>
                      <h3 className="font-mono text-base font-semibold text-[var(--color-foreground)] sm:text-lg">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm text-[var(--color-muted)]">{project.context}</p>
                    </div>
                    {project.links.length > 0 && (
                      <div className="flex shrink-0 gap-3 font-mono text-xs text-[var(--color-accent)] sm:text-sm">
                        {project.links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition-opacity hover:opacity-70"
                          >
                            {link.label} ↗
                          </a>
                        ))}
                      </div>
                    )}
                  </div>

                  <p className="mt-4 text-sm leading-6 text-gray-300 sm:text-base">
                    <span className="mr-2 font-mono text-xs text-[var(--color-accent)]">tl;dr</span>
                    {project.tldr}
                  </p>

                  {project.accepted && (
                    <p className="mt-2 text-sm leading-6 text-gray-300 sm:text-base">{project.accepted}</p>
                  )}

                  <div className="mt-4 flex flex-wrap items-start gap-2 empty:hidden">
                    {project.abstract && (
                      <details className="group">
                        <summary className="inline-flex cursor-pointer list-none items-center gap-2 rounded border border-white/15 px-3 py-1 font-mono text-xs text-[var(--color-muted)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] [&::-webkit-details-marker]:hidden">
                          <span className="transition-transform group-open:rotate-90" aria-hidden="true">▸</span>
                          abstract
                        </summary>
                        <p className="mt-3 border-l border-[var(--color-accent)]/40 pl-4 text-sm leading-6 text-gray-400">
                          {project.abstract}
                        </p>
                      </details>
                    )}
                    {project.poster && (
                      <a
                        href={project.poster.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded border border-white/15 px-3 py-1 font-mono text-xs text-[var(--color-muted)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                      >
                        {project.poster.label} ↗
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </section>
    </SubpageLayout>
  );
}
