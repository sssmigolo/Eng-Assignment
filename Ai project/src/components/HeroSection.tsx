import {useState} from 'react';
import {ArrowRight, ArrowUpRight} from 'lucide-react';
import studioImage from '../assets/images/swiss_engineering_studio_1797511197236.jpg';
import {GITHUB_PROFILE_URL, KEY_FACTS, REPO_PROJECTS, type PageId} from '../data/portfolio';

interface HeroSectionProps {
  onNavigate: (page: PageId) => void;
}

export function HeroSection({onNavigate}: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <>
      <section className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-6xl px-6 py-14 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="font-mono text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  KNUST <span aria-hidden="true">·</span> Computer Engineering
                </p>

                <h1
                  className="mt-5 max-w-2xl text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06] dark:text-zinc-50"
                  style={{textWrap: 'balance'}}
                >
                  Building production apps and running local AI.
                </h1>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                  I&apos;m Micglad, a Computer Engineering student at KNUST. I build apps for
                  production and work on running and developing local AI models—from offline
                  assistants to mobile and web apps.
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-5">
                <a
                  href={GITHUB_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 bg-red-600 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 dark:hover:bg-zinc-100 dark:hover:text-zinc-950"
                >
                  <span>View GitHub Profile</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-zinc-300 bg-white px-5 py-3 text-sm font-medium text-zinc-900 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-400"
                >
                  <span>See My Projects</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full border border-zinc-200 bg-white p-2 dark:border-zinc-800 dark:bg-zinc-900">
                {!imageError ? (
                  <img
                    src={studioImage}
                    alt="Minimalist computer engineering desk setup with laptop and mechanical keyboard"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="aspect-[4/3] w-full object-cover lg:h-full lg:aspect-auto"
                  />
                ) : (
                  <div className="flex aspect-[4/3] w-full flex-col justify-between bg-zinc-100 p-8 lg:h-full lg:aspect-auto dark:bg-zinc-800">
                    <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      KNUST · KUMASI
                    </span>
                    <div>
                      <p className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                        Micglad
                      </p>
                      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                        Computer Engineering · Production Apps &amp; Local AI
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-zinc-200 sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4 dark:divide-zinc-800">
            {KEY_FACTS.map((fact) => {
              const inner = (
                <div className="flex h-full flex-col justify-between px-6 py-5 lg:px-8">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      {fact.label}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-red-600 dark:text-red-500">
                      {fact.index}
                    </span>
                  </div>
                  <div className="mt-3">
                    <p className="text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                      {fact.value}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {fact.detail}
                    </p>
                  </div>
                </div>
              );

              if (fact.href) {
                return (
                  <a
                    key={fact.index}
                    href={fact.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block transition-colors duration-150 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-red-600 dark:hover:bg-zinc-800/70"
                  >
                    {inner}
                  </a>
                );
              }

              return (
                <div key={fact.index} className="border-b border-zinc-200 sm:border-b-0 dark:border-zinc-800">
                  {inner}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
          <div className="flex flex-col items-start justify-between gap-6 border-b border-zinc-200 pb-8 sm:flex-row sm:items-end dark:border-zinc-800">
            <div>
              <p className="font-mono text-xs font-medium tabular-nums text-red-600 dark:text-red-500">
                01.
              </p>
              <h2
                className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50"
                style={{textWrap: 'balance'}}
              >
                Featured Repositories
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex min-h-[40px] items-center gap-2 font-mono text-xs font-semibold text-zinc-950 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600 dark:text-zinc-100 dark:hover:text-red-500"
            >
              <span>View All 4 Projects</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 border-t border-l border-zinc-200 md:grid-cols-2 dark:border-zinc-800">
            {REPO_PROJECTS.slice(0, 2).map((project) => (
              <article
                key={project.index}
                className="flex flex-col justify-between border-r border-b border-zinc-200 bg-zinc-50 p-8 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-xs tabular-nums text-zinc-400">
                      {project.index}
                    </span>
                    <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      {project.categoryLabel} · {project.stack}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                    {project.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-zinc-200 pt-4 dark:border-zinc-800">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs font-medium text-zinc-950 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600 dark:text-zinc-100 dark:hover:text-red-500"
                  >
                    <span>View Repo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-6 border border-zinc-200 bg-zinc-50 p-8 sm:flex-row sm:items-center dark:border-zinc-800 dark:bg-zinc-900">
            <div>
              <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                Collaborations &amp; Inquiries
              </p>
              <p className="mt-1.5 text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                Want to reach out about a project or local AI build?
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex min-h-[44px] items-center gap-2 bg-zinc-950 px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-red-600 dark:hover:text-white"
            >
              <span>Open Contact Form</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
