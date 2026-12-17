import {ArrowUpRight} from 'lucide-react';
import {GITHUB_PROFILE_URL, KNUST_COURSEWORK} from '../data/portfolio';

export function EducationPage() {
  return (
    <section className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-medium tabular-nums text-red-600 dark:text-red-500">
              03. Education
            </p>
            <h1
              className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50"
              style={{textWrap: 'balance'}}
            >
              KNUST Computer Engineering
            </h1>
            <p className="mt-3 font-mono text-xs text-zinc-500 dark:text-zinc-400">
              Kumasi, Ghana
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="border border-zinc-200 bg-white p-8 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-zinc-200 pb-6 dark:border-zinc-800">
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                    BSc. Computer Engineering
                  </h2>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                    Kwame Nkrumah University of Science and Technology (KNUST)
                  </p>
                </div>
                <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  Undergraduate
                </span>
              </div>

              <p className="mt-6 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                Studying computer engineering with a mix of hardware, systems, and software—and
                using that foundation to build production apps and run local AI models on real
                machines.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-3 border-t border-zinc-200 pt-6 sm:grid-cols-2 dark:border-zinc-800">
                {KNUST_COURSEWORK.map((course, idx) => (
                  <div key={course} className="flex items-baseline gap-3">
                    <span className="font-mono text-xs tabular-nums text-zinc-400">
                      0{idx + 1}
                    </span>
                    <span className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                      {course}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 border-t border-l border-zinc-200 bg-white sm:grid-cols-2 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="border-r border-b border-zinc-200 p-8 dark:border-zinc-800">
                <p className="font-mono text-xs text-zinc-400">01</p>
                <h3 className="mt-3 text-base font-semibold text-zinc-950 dark:text-zinc-50">
                  Systems to Software
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  Coursework in computer architecture and operating systems directly helps when
                  tuning local AI models to run efficiently on CPU and GPU hardware.
                </p>
              </div>
              <div className="border-r border-b border-zinc-200 p-8 dark:border-zinc-800">
                <p className="font-mono text-xs text-zinc-400">02</p>
                <h3 className="mt-3 text-base font-semibold text-zinc-950 dark:text-zinc-50">
                  Built for Production
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  Combining clean frontend design, mobile builds, and practical backend APIs to
                  ship working apps rather than classroom-only demos.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col items-start justify-between gap-4 border border-zinc-200 bg-white p-6 sm:flex-row sm:items-center dark:border-zinc-800 dark:bg-zinc-900">
              <p className="text-sm text-zinc-600 dark:text-zinc-300">
                Explore how this coursework translates into working code on GitHub.
              </p>
              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 font-mono text-xs font-semibold text-zinc-950 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600 dark:text-zinc-100 dark:hover:text-red-500"
              >
                <span>github.com/sssmigolo</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
