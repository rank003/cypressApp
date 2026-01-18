const services = [
  {
    title: 'Landing Pages & Websites',
    points: [
      'High-converting hero sections (clear headline, CTA, trust).',
      'Mobile-first layouts so your site looks great on any screen.',
      'SEO-friendly structure (headings, metadata, clean navigation).',
      'Performance basics (lazy loading, optimized assets, clean code).'
    ]
  },
  {
    title: 'Forms & Lead Capture',
    points: [
      'Contact forms with validation (no messy submissions).',
      'Clear error messages that help users fix mistakes quickly.',
      'Optional integrations (email, spreadsheets, CRM) when you add a backend.',
      'Spam reduction patterns (basic checks, honeypot fields, etc.).'
    ]
  },
  {
    title: 'Automation & QA (Cypress-ready)',
    points: [
      'Automated UI tests for critical flows (login, signup, checkout, etc.).',
      'Regression testing so updates don’t break existing features.',
      'CI/CD integration (run tests on every pull request).',
      'Test reports and screenshots/videos to help you debug faster.'
    ]
  }
];

export default function About() {
  return (
    <section className="grid gap-6">
      <div className="rounded-3xl bg-white/65 backdrop-blur border border-white/30 shadow-soft p-6 sm:p-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold">About SpongeBiz</h1>
        <p className="mt-4 text-slate-700 leading-relaxed">
          SpongeBiz is a small studio focused on building clean web experiences for businesses.
          We combine good UI design, strong frontend engineering, and practical automation so your product is
          not only beautiful, but also stable and easy to maintain.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {services.map((s) => (
          <div
            key={s.title}
            className="rounded-3xl bg-white/60 backdrop-blur border border-white/30 shadow-soft p-6"
          >
            <h2 className="text-xl font-extrabold">{s.title}</h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-700">
              {s.points.map((p) => (
                <li key={p} className="flex gap-2">
                  <span className="mt-2 h-2 w-2 rounded-full bg-slate-900 flex-shrink-0" aria-hidden="true" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="rounded-3xl bg-white/55 backdrop-blur border border-white/30 shadow-soft p-6 sm:p-8">
        <h3 className="text-xl font-extrabold">How we work</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            {
              title: '1) Discover',
              text: 'We understand your goal, your customers, and your best call-to-action.'
            },
            {
              title: '2) Design + Build',
              text: 'We create a clean UI and implement it in React + TypeScript with Tailwind.'
            },
            {
              title: '3) Improve',
              text: 'We refine performance, accessibility, and (if needed) add automated tests.'
            }
          ].map((step) => (
            <div key={step.title} className="rounded-2xl bg-white/60 border border-white/40 p-4">
              <div className="font-extrabold">{step.title}</div>
              <div className="text-sm text-slate-600 mt-1">{step.text}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
