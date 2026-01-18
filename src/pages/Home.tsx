import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="grid gap-8 lg:grid-cols-2 items-center">
      <div className="rounded-3xl bg-white/65 backdrop-blur border border-white/30 shadow-soft p-6 sm:p-8">
        <p className="inline-flex items-center gap-2 rounded-full bg-slate-900 text-white px-3 py-1 text-xs font-semibold">
          <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
          Modern Web + Automation
        </p>

        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold leading-tight">
          Build a high-performance website that feels simple, fast, and premium.
        </h1>

        <p className="mt-4 text-slate-700 leading-relaxed">
          SpongeBiz helps small businesses launch clean landing pages, convert leads with smart forms,
          and keep everything maintainable. Think: design polish + reliable code + smooth UX.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-2xl bg-slate-900 text-white px-5 py-3 font-semibold shadow hover:opacity-95 transition"
          >
            Contact Us
          </Link>
          <Link
            to="/about"
            className="inline-flex items-center justify-center rounded-2xl bg-white/60 border border-white/50 px-5 py-3 font-semibold text-slate-900 hover:bg-white/80 transition"
          >
            Our Services
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { title: 'Fast', text: 'Optimized pages that load quickly.' },
            { title: 'Responsive', text: 'Looks great on phone, tablet, desktop.' },
            { title: 'SEO-ready', text: 'Clean structure for search engines.' }
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-2xl bg-white/55 border border-white/40 p-4"
            >
              <div className="text-lg font-extrabold">{card.title}</div>
              <div className="mt-1 text-sm text-slate-600">{card.text}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl bg-white/45 backdrop-blur border border-white/30 shadow-soft p-6 sm:p-8">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold">Landing Preview</h2>
            <p className="text-sm text-slate-600">A simple hero + highlights layout.</p>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-red-400" />
            <span className="h-3 w-3 rounded-full bg-yellow-400" />
            <span className="h-3 w-3 rounded-full bg-green-400" />
          </div>
        </div>

        <div className="mt-6 rounded-3xl bg-gradient-to-br from-yellow-200/70 to-cyan-200/70 border border-white/40 p-6">
          <div className="text-sm font-semibold text-slate-700">SpongeBiz Starter</div>
          <div className="mt-2 text-2xl font-extrabold">Turn visitors into customers.</div>
          <p className="mt-2 text-slate-700">
            We design and build landing pages with clean navigation, clear messaging,
            and simple conversion flows.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white/60 p-4 border border-white/40">
              <div className="text-sm font-semibold">Clear copy</div>
              <div className="text-xs text-slate-600 mt-1">Say the right thing quickly.</div>
            </div>
            <div className="rounded-2xl bg-white/60 p-4 border border-white/40">
              <div className="text-sm font-semibold">Lead capture</div>
              <div className="text-xs text-slate-600 mt-1">Forms that are easy to use.</div>
            </div>
          </div>
        </div>

        <p className="mt-6 text-sm text-slate-600">
          Tip: Use the Navbar above to switch pages. The animated sponge background stays on every page.
        </p>
      </div>
    </section>
  );
}
