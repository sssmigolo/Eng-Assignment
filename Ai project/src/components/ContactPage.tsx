import {useState, type FormEvent} from 'react';
import {AlertCircle, ArrowUpRight, CheckCircle2} from 'lucide-react';
import {GITHUB_PROFILE_URL} from '../data/portfolio';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

interface SubmittedData {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Production App Development');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedData | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitted({
      name: name.trim(),
      email: email.trim(),
      topic,
      message: message.trim(),
    });
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setTopic('Production App Development');
    setMessage('');
    setErrors({});
    setSubmitted(null);
  };

  return (
    <section className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium tabular-nums text-red-600 dark:text-red-500">
              04. Contact
            </p>
            <h1
              className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50"
              style={{textWrap: 'balance'}}
            >
              Get in Touch
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
              Have a question about my local AI setups, production web apps, or collaboration?
              Send a message below or connect through GitHub.
            </p>

            <div className="mt-8 border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
              <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">GitHub Profile</p>
              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-base font-semibold text-zinc-950 transition-colors duration-150 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600 dark:text-zinc-50 dark:hover:text-red-500"
              >
                <span>github.com/sssmigolo</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-zinc-200 bg-white p-8 dark:border-zinc-800 dark:bg-zinc-900">
              {submitted ? (
                <div role="status" className="space-y-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                    <div>
                      <h2 className="text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                        Message Validated &amp; Ready
                      </h2>
                      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                        Thanks, {submitted.name}. Your inquiry details passed validation cleanly.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 gap-4 border-t border-b border-zinc-200 py-5 text-sm dark:border-zinc-800">
                    <div>
                      <dt className="font-mono text-xs text-zinc-500 dark:text-zinc-400">Email</dt>
                      <dd className="mt-1 text-zinc-900 dark:text-zinc-100">{submitted.email}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs text-zinc-500 dark:text-zinc-400">Topic</dt>
                      <dd className="mt-1 text-zinc-900 dark:text-zinc-100">{submitted.topic}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                        Message
                      </dt>
                      <dd className="mt-1 whitespace-pre-wrap text-zinc-700 dark:text-zinc-300">
                        {submitted.message}
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[44px] items-center bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-red-600 dark:hover:text-white"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-zinc-950 dark:text-zinc-100"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) {
                          setErrors((prev) => ({...prev, name: undefined}));
                        }
                      }}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className="mt-2 block w-full border border-zinc-300 bg-zinc-50 px-4 py-3 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:placeholder:text-zinc-500 dark:focus:border-zinc-300"
                    />
                    {errors.name ? (
                      <p
                        id="contact-name-error"
                        className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-zinc-950 dark:text-zinc-100"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) {
                          setErrors((prev) => ({...prev, email: undefined}));
                        }
                      }}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className="mt-2 block w-full border border-zinc-300 bg-zinc-50 px-4 py-3 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:placeholder:text-zinc-500 dark:focus:border-zinc-300"
                    />
                    {errors.email ? (
                      <p
                        id="contact-email-error"
                        className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-sm font-semibold text-zinc-950 dark:text-zinc-100"
                    >
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      name="topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-2 block w-full border border-zinc-300 bg-zinc-50 px-4 py-3 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-zinc-300"
                    >
                      <option value="Production App Development">Production App Development</option>
                      <option value="Local AI & Model Running">Local AI &amp; Model Running</option>
                      <option value="Open Source / GitHub Collaboration">
                        Open Source / GitHub Collaboration
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-zinc-950 dark:text-zinc-100"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) {
                          setErrors((prev) => ({...prev, message: undefined}));
                        }
                      }}
                      placeholder="Write a brief note about your project or question..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className="mt-2 block w-full border border-zinc-300 bg-zinc-50 px-4 py-3 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:placeholder:text-zinc-500 dark:focus:border-zinc-300"
                    />
                    {errors.message ? (
                      <p
                        id="contact-message-error"
                        className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    ) : null}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center bg-red-600 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 dark:hover:bg-zinc-100 dark:hover:text-zinc-950"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
