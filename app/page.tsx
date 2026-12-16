
import Link from "next/link";

const providers = [
  "OpenAI",
  "Anthropic",
  "Google Gemini",
  "Mistral",
  "DeepSeek",
  "Llama / Open-weight",
];

const features = [
  {
    number: "01",
    title: "Model optimization",
    description:
      "Find lower-cost models that may meet your workload's quality requirements instead of using expensive models for every task.",
  },
  {
    number: "02",
    title: "Prompt caching",
    description:
      "Identify repeated prompt prefixes that could benefit from provider-supported prompt caching.",
  },
  {
    number: "03",
    title: "Batch processing",
    description:
      "Estimate potential savings by moving eligible non-urgent requests to discounted batch processing.",
  },
  {
    number: "04",
    title: "Intelligent routing",
    description:
      "Explore how routing different requests to suitable models can reduce unnecessary API expenditure.",
  },
];

const steps = [
  {
    number: "01",
    title: "Describe your workload",
    description:
      "Enter your AI provider, model, monthly requests, token usage and task requirements.",
  },
  {
    number: "02",
    title: "Analyze your spending",
    description:
      "Our cost engine evaluates your workload using model pricing and optimization assumptions.",
  },
  {
    number: "03",
    title: "Explore recommendations",
    description:
      "Compare your current estimated spending with potential optimized costs and savings.",
  },
  {
    number: "04",
    title: "Save and share",
    description:
      "Save your report and share a public results link when the report feature is available.",
  },
];

const faqs = [
  {
    question: "What is an LLM Cost Optimizer?",
    answer:
      "It is a tool designed to help businesses understand their LLM API expenditure and identify potential ways to reduce costs without unnecessarily sacrificing output quality.",
  },
  {
    question: "Which AI providers are supported?",
    answer:
      "The planned model catalogue covers OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek and hosted open-weight models.",
  },
  {
    question: "How are savings estimated?",
    answer:
      "Estimates are based on token usage, published provider pricing and applicable optimization assumptions. Actual savings depend on your workload, model quality requirements and implementation.",
  },
  {
    question: "Will optimization affect response quality?",
    answer:
      "Recommendations consider your selected quality requirement. However, model suitability should be validated against your own tasks and evaluation criteria.",
  },
  {
    question: "Is my workload information stored?",
    answer:
      "The current workload form stores entries in your browser's local storage. Server-side report storage and email features are planned for a later implementation stage.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-slate-950 text-white">

      {/* Navigation */}
      <nav className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold">
              M
            </div>

            <span className="text-lg font-bold tracking-tight">
              LLM Cost Optimizer
            </span>
          </Link>

          <div className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            <a href="#features" className="hover:text-white">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-white">
              How it works
            </a>
            <a href="#faq" className="hover:text-white">
              FAQ
            </a>
          </div>

          <Link
            href="/optimizer"
            className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold transition hover:bg-blue-500"
          >
            Analyze workload
          </Link>

        </div>
      </nav>

      {/* Hero section */}
      <section className="relative px-6 py-24 sm:py-32">
        <div className="pointer-events-none absolute left-1/2 top-10 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-600/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              Smarter AI spending starts here
            </div>

            <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
              Make every AI token
              <span className="text-blue-400"> count.</span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">
              Understand your LLM API spending, discover cost-saving
              opportunities and find more efficient ways to run your
              AI workloads without compromising the quality you need.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">

              <Link
                href="/optimizer"
                className="rounded-xl bg-blue-600 px-7 py-4 text-center font-semibold transition hover:bg-blue-500"
              >
                Optimize your AI costs →
              </Link>

              <a
                href="#how-it-works"
                className="rounded-xl border border-slate-700 px-7 py-4 text-center font-semibold text-slate-200 transition hover:bg-slate-900"
              >
                See how it works
              </a>

            </div>

            <p className="mt-5 text-sm text-slate-500">
              No account required to explore the workload form.
            </p>
          </div>

          {/* Dashboard preview */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-2xl shadow-blue-950/20 sm:p-7">

            <div className="flex items-center justify-between border-b border-slate-800 pb-5">
              <div>
                <p className="text-sm text-slate-400">
                  Cost overview
                </p>
                <h2 className="mt-1 text-lg font-semibold">
                  AI spending dashboard
                </h2>
              </div>

              <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs text-blue-300">
                Preview
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">

              <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
                <p className="text-sm text-slate-400">
                  Current monthly cost
                </p>
                <p className="mt-3 text-2xl font-bold">
                  $2,400
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Illustrative example
                </p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
                <p className="text-sm text-slate-400">
                  Optimized monthly cost
                </p>
                <p className="mt-3 text-2xl font-bold text-emerald-400">
                  $1,650
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Illustrative estimate
                </p>
              </div>

            </div>

            <div className="mt-5 rounded-xl border border-slate-800 bg-slate-950 p-5">

              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-300">
                  Potential monthly savings
                </p>
                <span className="text-xl font-bold text-emerald-400">
                  $750
                </span>
              </div>

              <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-800">
                <div className="h-full w-[31.25%] rounded-full bg-emerald-400" />
              </div>

              <p className="mt-3 text-xs text-slate-500">
                Example values for design illustration only. Not actual
                calculated results or customer savings.
              </p>

            </div>

            <div className="mt-5 space-y-4">

              <p className="text-sm font-semibold text-slate-300">
                Optimization opportunities
              </p>

              {[
                { label: "Model selection", value: "Lower-cost alternatives" },
                { label: "Prompt caching", value: "Repeated input reduction" },
                { label: "Batch processing", value: "Flexible request scheduling" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-3 border-b border-slate-800 pb-3 text-sm"
                >
                  <span className="text-slate-400">{item.label}</span>
                  <span className="text-right text-slate-200">
                    {item.value}
                  </span>
                </div>
              ))}

            </div>
          </div>

        </div>
      </section>

      {/* Providers */}
      <section className="border-y border-slate-800 bg-slate-900/40 px-6 py-12">
        <div className="mx-auto max-w-7xl text-center">

          <p className="text-sm font-medium uppercase tracking-widest text-slate-500">
            Designed for multiple LLM providers
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            {providers.map((provider) => (
              <div
                key={provider}
                className="rounded-xl border border-slate-800 bg-slate-950 px-5 py-3 text-sm font-medium text-slate-300"
              >
                {provider}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-6 py-24">
        <div className="mx-auto max-w-7xl">

          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
              Features
            </p>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Optimize more than just model prices.
            </h2>

            <p className="mt-5 leading-7 text-slate-400">
              LLM expenditure can be influenced by model selection,
              prompt structure, request scheduling and routing.
              Explore several optimization strategies in one place.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {features.map((feature) => (
              <article
                key={feature.number}
                className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition hover:-translate-y-1 hover:border-blue-500/50"
              >
                <span className="text-sm font-bold text-blue-400">
                  {feature.number}
                </span>

                <h3 className="mt-7 text-xl font-semibold">
                  {feature.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {feature.description}
                </p>
              </article>
            ))}

          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="border-y border-slate-800 bg-slate-900/40 px-6 py-24"
      >
        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
              Simple process
            </p>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              How it works
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-slate-400">
              Start with your existing workload and explore
              data-driven opportunities to improve cost efficiency.
            </p>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

            {steps.map((step) => (
              <article key={step.number} className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600/15 font-bold text-blue-400">
                  {step.number}
                </div>

                <h3 className="mt-6 text-lg font-semibold">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {step.description}
                </p>
              </article>
            ))}

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-950 to-slate-900 px-6 py-16 text-center sm:px-12">

          <p className="text-sm font-semibold uppercase tracking-widest text-blue-300">
            Start optimizing
          </p>

          <h2 className="mt-5 text-3xl font-bold sm:text-4xl">
            Know where your AI budget goes.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">
            Describe your workloads and start exploring ways
            to make your LLM usage more cost-efficient.
          </p>

          <Link
            href="/optimizer"
            className="mt-9 inline-flex rounded-xl bg-blue-600 px-8 py-4 font-semibold transition hover:bg-blue-500"
          >
            Analyze my workload →
          </Link>

        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-slate-800 px-6 py-24">
        <div className="mx-auto max-w-4xl">

          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
              FAQ
            </p>

            <h2 className="mt-4 text-3xl font-bold">
              Frequently asked questions
            </h2>
          </div>

          <div className="mt-12 space-y-4">

            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-slate-800 bg-slate-900/60 p-5"
              >
                <summary className="cursor-pointer list-none font-semibold text-slate-200">
                  <span className="flex items-center justify-between gap-4">
                    {faq.question}
                    <span className="text-xl text-blue-400 transition group-open:rotate-45">
                      +
                    </span>
                  </span>
                </summary>

                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {faq.answer}
                </p>
              </details>
            ))}

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-slate-500 sm:flex-row">

          <div className="font-semibold text-slate-300">
            LLM Cost Optimizer
          </div>

          <p>
            Helping businesses understand and optimize LLM API costs.
          </p>

          <Link
            href="/optimizer"
            className="text-blue-400 hover:text-blue-300"
          >
            Get started →
          </Link>

        </div>
      </footer>

    </main>
  );
}
