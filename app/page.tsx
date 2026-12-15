
const providers = [
  { name: "OpenAI", model: "GPT models", symbol: "◎" },
  { name: "Anthropic", model: "Claude models", symbol: "✳" },
  { name: "Google Gemini", model: "Gemini models", symbol: "✦" },
  { name: "Mistral", model: "Mistral models", symbol: "🌬" },
  { name: "DeepSeek", model: "DeepSeek models", symbol: "◈" },
  { name: "Open-weight", model: "Hosted open models", symbol: "⬡" },
];

const steps = [
  {
    number: "01",
    title: "Describe your workload",
    description:
      "Add your AI providers, models, monthly requests, token usage and quality requirements.",
  },
  {
    number: "02",
    title: "Analyze your spending",
    description:
      "Calculate your current estimated API costs using published model pricing.",
  },
  {
    number: "03",
    title: "Discover opportunities",
    description:
      "Compare model alternatives and explore caching, batching and routing strategies.",
  },
  {
    number: "04",
    title: "See your savings",
    description:
      "Review your optimized cost estimate and save or share your report.",
  },
];

const features = [
  {
    icon: "⇄",
    title: "Smarter model selection",
    description:
      "Find less expensive models that match the quality your workload requires.",
  },
  {
    icon: "◉",
    title: "Prompt caching",
    description:
      "Estimate potential savings when repeated prompt prefixes can be cached.",
  },
  {
    icon: "▦",
    title: "Batch processing",
    description:
      "Identify requests that can wait and may qualify for lower batch pricing.",
  },
  {
    icon: "⌘",
    title: "Intelligent routing",
    description:
      "Explore splitting requests across models based on task complexity and cost.",
  },
];

const faqs = [
  {
    question: "Is the LLM Cost Optimizer free?",
    answer:
      "Yes. The application is designed as a free tool to help users estimate LLM API costs and identify optimization opportunities.",
  },
  {
    question: "Which AI providers are supported?",
    answer:
      "The planned provider coverage includes OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek and a hosted open-weight model provider.",
  },
  {
    question: "How accurate are the estimates?",
    answer:
      "Estimates use published provider prices and the workload information you provide. Actual costs can vary with usage, pricing changes and implementation details.",
  },
  {
    question: "Will cheaper models affect quality?",
    answer:
      "Different models perform differently. Recommendations will consider task type and quality requirements, but alternatives should be validated before production use.",
  },
  {
    question: "Is my data stored?",
    answer:
      "You can view estimates before providing an email. If you choose to save a report, relevant report information and your contact details may be stored. Public reports will exclude private contact information.",
  },
];

export default function Home() {
  return (
    <main>
      <nav className="navbar">
        <a className="brand" href="#">
          <span className="brand-mark">L</span>
          <span>llm<span className="brand-light">optimizer</span></span>
        </a>

        <div className="nav-links">
          <a href="#how-it-works">How it works</a>
          <a href="#features">Features</a>
          <a href="#providers">Providers</a>
          <a href="#faq">FAQ</a>
        </div>

        <a className="nav-cta" href="#get-started">
          Get started <span>↗</span>
        </a>
      </nav>

      <section className="hero">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />

        <div className="hero-content">
          <div className="eyebrow">
            <span className="status-dot" />
            INTELLIGENT LLM COST OPTIMIZATION
          </div>

          <h1>
            Stop overpaying
            <br />
            for <span className="gradient-text">AI.</span>
          </h1>

          <p className="hero-description">
            Your AI shouldn&apos;t cost more than it needs to.
            Understand your LLM spending, discover smarter alternatives,
            and find opportunities to save.
          </p>

          <div className="hero-actions">
            <a className="primary-button" href="#get-started">
              Optimize my costs <span>→</span>
            </a>
            <a className="secondary-button" href="#how-it-works">
              See how it works
            </a>
          </div>

          <div className="hero-note">
            <span>✓</span> Free to use
            <span>✓</span> No account required
            <span>✓</span> Transparent estimates
          </div>
        </div>

        <div className="dashboard-preview">
          <div className="preview-topbar">
            <div className="preview-dots">
              <i />
              <i />
              <i />
            </div>
            <span>YOUR COST OVERVIEW</span>
            <span className="preview-live">PREVIEW</span>
          </div>

          <div className="preview-body">
            <div className="preview-heading">
              <div>
                <p className="preview-label">MONTHLY SPENDING</p>
                <h2>See the bigger picture.</h2>
              </div>
              <span className="preview-icon">✦</span>
            </div>

            <div className="cost-cards">
              <div className="cost-card">
                <p>Current estimate</p>
                <strong>$2,400</strong>
                <span>Illustrative monthly cost</span>
              </div>
              <div className="cost-card optimized">
                <p>Optimized estimate</p>
                <strong>$1,350</strong>
                <span>Illustrative monthly cost</span>
              </div>
            </div>

            <div className="savings-panel">
              <div>
                <span className="savings-label">Potential monthly difference</span>
                <strong>$1,050</strong>
              </div>
              <span className="savings-percent">43.75%</span>
            </div>

            <div className="preview-chart">
              <div className="chart-heading">
                <span>Cost comparison</span>
                <span>Illustrative data</span>
              </div>
              <div className="chart-row">
                <span>Current</span>
                <div className="chart-track">
                  <div className="chart-fill current-fill" />
                </div>
                <strong>$2,400</strong>
              </div>
              <div className="chart-row">
                <span>Optimized</span>
                <div className="chart-track">
                  <div className="chart-fill optimized-fill" />
                </div>
                <strong>$1,350</strong>
              </div>
            </div>
            <p className="preview-disclaimer">
              Design preview only. These are not calculated results.
            </p>
          </div>
        </div>
      </section>

      <section className="provider-section" id="providers">
        <p>COMPARE MODELS ACROSS LEADING AI PROVIDERS</p>
        <div className="provider-grid">
          {providers.map((provider) => (
            <div className="provider-item" key={provider.name}>
              <span className="provider-symbol">{provider.symbol}</span>
              <div>
                <strong>{provider.name}</strong>
                <small>{provider.model}</small>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section how-section" id="how-it-works">
        <div className="section-heading">
          <span className="section-tag">THE PROCESS</span>
          <h2>
            Four steps to
            <br />
            <span className="gradient-text">smarter AI spending.</span>
          </h2>
          <p>
            From understanding your workload to discovering ways to
            optimize it. Everything starts with your usage.
          </p>
        </div>

        <div className="steps-grid">
          {steps.map((step) => (
            <article className="step-card" key={step.number}>
              <span className="step-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <span className="step-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section features-section" id="features">
        <div className="section-heading">
          <span className="section-tag">OPTIMIZATION TOOLKIT</span>
          <h2>
            Make every token
            <br />
            <span className="gradient-text">work smarter.</span>
          </h2>
          <p>
            More than a price comparison. Understand the different ways
            your AI workload could become more cost-efficient.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <span className="feature-icon">{feature.icon}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cta-section" id="get-started">
        <div className="cta-glow" />
        <span className="section-tag">READY TO TAKE CONTROL?</span>
        <h2>
          Your AI budget
          <br />
          deserves <span className="gradient-text">better.</span>
        </h2>
        <p>
          Start with your workload. Discover where your money goes
          and what you could save.
        </p>
        <a className="primary-button" href="#how-it-works">
          Explore the optimizer <span>→</span>
        </a>
        <small>Free to use · No account required</small>
      </section>

      <section className="section faq-section" id="faq">
        <div className="section-heading">
          <span className="section-tag">GOT QUESTIONS?</span>
          <h2>Frequently asked questions.</h2>
        </div>

        <div className="faq-list">
          {faqs.map((faq) => (
            <details className="faq-item" key={faq.question}>
              <summary>
                {faq.question}
                <span>+</span>
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="footer">
        <a className="brand" href="#">
          <span className="brand-mark">L</span>
          <span>llm<span className="brand-light">optimizer</span></span>
        </a>
        <p>Make your AI spending smarter.</p>
        <span>© 2026 LLM Cost Optimizer. Built with purpose.</span>
      </footer>
    </main>
  );
}
