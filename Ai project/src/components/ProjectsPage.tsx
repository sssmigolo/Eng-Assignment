import {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {
  GITHUB_REPOS_URL,
  REPO_PROJECTS,
  STACK_DOMAINS,
  type ProjectCategory,
} from '../data/portfolio';

const FILTER_OPTIONS: {id: ProjectCategory; label: string}[] = [
  {id: 'all', label: 'All Projects'},
  {id: 'local-ai', label: 'Local AI'},
  {id: 'web-mobile', label: 'Web & Mobile'},
];

export function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');

  const filteredProjects =
    activeFilter === 'all'
      ? REPO_PROJECTS
      : REPO_PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <>
      <section className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-medium tabular-nums text-red-600 dark:text-red-500">
                01. Projects
              </p>
              <h1
                className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50"
                style={{textWrap: 'balance'}}
              >
                Projects from GitHub
              </h1>
            </div>
            <div className="lg:col-span-7">
              <p className="max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                Real repositories from my GitHub account covering offline local AI assistants,
                document search agents, mobile and web apps, and education tools.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <div
                  role="group"
                  aria-label="Filter projects by category"
                  className="inline-flex items-center gap-1 border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-900"
                >
                  {FILTER_OPTIONS.map((option) => {
                    const isSelected = activeFilter === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setActiveFilter(option.id)}
                        aria-pressed={isSelected}
                        className={`min-h-[36px] px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 ${
                          isSelected
                            ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950'
                            : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>

                <p className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                  Showing {filteredProjects.length} of {REPO_PROJECTS.length} repositories
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 border-t border-l border-zinc-200 bg-white md:grid-cols-2 dark:border-zinc-800 dark:bg-zinc-900">
            {filteredProjects.map((project) => (
              <article
                key={project.index}
                className="flex flex-col justify-between border-r border-b border-zinc-200 p-8 dark:border-zinc-800"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-xs font-medium tabular-nums text-zinc-400">
                      {project.index}
                    </span>
                    <span className="font-mono text-xs text-zinc-500 text-right dark:text-zinc-400">
                      {project.categoryLabel} · {project.stack}
                    </span>
                  </div>
                  <h2 className="mt-4 text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                    {project.name}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-zinc-100 pt-4 dark:border-zinc-800">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs font-medium text-zinc-950 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600 dark:text-zinc-100 dark:hover:text-red-500"
                  >
                    <span>View Repo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs font-medium text-zinc-600 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600 dark:text-zinc-400 dark:hover:text-red-500"
                    >
                      <span>Live App</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-medium tabular-nums text-red-600 dark:text-red-500">
                02.
              </p>
              <h2
                className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50"
                style={{textWrap: 'balance'}}
              >
                Tools &amp; Stack
              </h2>
            </div>
            <div className="lg:col-span-8">
              <p className="max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                The languages, frameworks, and local AI tools used across my repositories.
              </p>
            </div>
          </div>

          <div className="mt-12 border-t border-b border-zinc-200 divide-y divide-zinc-200 dark:border-zinc-800 dark:divide-zinc-800">
            {STACK_DOMAINS.map((item) => (
              <div
                key={item.index}
                className="grid grid-cols-1 items-baseline gap-4 py-6 md:grid-cols-12"
              >
                <div className="flex items-baseline gap-4 md:col-span-4">
                  <span className="font-mono text-xs tabular-nums text-zinc-400">
                    {item.index}
                  </span>
                  <h3 className="text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                    {item.domain}
                  </h3>
                </div>
                <p className="font-mono text-xs text-zinc-700 md:col-span-5 dark:text-zinc-300">
                  {item.technologies}
                </p>
                <p className="text-sm text-zinc-500 md:col-span-3 md:text-right dark:text-zinc-400">
                  {item.emphasis}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-6 border border-zinc-200 bg-zinc-50 p-8 sm:flex-row sm:items-center dark:border-zinc-800 dark:bg-zinc-900">
            <div>
              <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                github.com/sssmigolo
              </p>
              <p className="mt-1.5 text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                See all repositories and source code on GitHub.
              </p>
            </div>
            <a
              href={GITHUB_REPOS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 bg-zinc-950 px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-red-600 dark:hover:text-white"
            >
              <span>Browse Repositories</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
