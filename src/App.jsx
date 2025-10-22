import React from "react";
import { motion } from "framer-motion";

// Equalizer AI — Single-file landing page
// TailwindCSS recommended. Minimal dependencies; no external assets required.

const features = [
  {
    title: "Big-brand results, small-budget spend",
    desc: "AI systems that plan, write, design, and post so small teams can compete with giants.",
  },
  {
    title: "Custom AI brand agent",
    desc: "Your own GPT trained on your offers, tone, FAQs, and playbooks.",
  },
  {
    title: "Automation that actually ships",
    desc: "Zapier/Make flows for content, leads, email, and reporting—ready day one.",
  },
  {
    title: "Crystal-clear analytics",
    desc: "Weekly AI insights and dashboards that tell you what's working and what to do next.",
  },
];

const packages = [
  {
    name: "AI Starter Audit",
    price: "$699",
    blurb: "Personalized roadmap + quick wins in 7 days.",
    items: [
      "60–90 min consult & discovery",
      "Brand voice + messaging guide",
      "30-day content plan + prompts",
      "Tool setup checklist (ChatGPT, Canva, GA4)",
    ],
    cta: "Book Audit",
  },
  {
    name: "AI Growth System",
    price: "$2,500",
    popular: true,
    blurb: "Done-with-you stack: content, email, and social automation.",
    items: [
      "Custom content engine (posts, emails, ads)",
      "Zapier/Make automations wired to your apps",
      "Lead capture + nurture sequences",
      "Weekly KPI dashboard + actions",
    ],
    cta: "Build My System",
  },
  {
    name: "AI Brand Agent",
    price: "$5,000",
    blurb: "Your on-brand GPT trained on offers, scripts, and FAQs.",
    items: [
      "Private GPT trained on your materials",
      "Website/chat widget + intake flows",
      "Knowledge base + tone guardrails",
      "Team training + playbook",
    ],
    cta: "Create My Agent",
  },
];

const faqs = [
  {
    q: "How fast can we launch?",
    a: "Audits ship in 7 days. Growth Systems launch in ~2–3 weeks. Agents typically 3–4 weeks depending on your materials.",
  },
  {
    q: "Do I need a big ad budget?",
    a: "No. Many clients start with organic + email. Paid media is optional and we size it to your goals.",
  },
  {
    q: "Will this work for my industry?",
    a: "Yes—playbooks exist for local services, e‑commerce, coaches, real estate, and more. We adapt to your offers and audience.",
  },
  {
    q: "What tools do you set up?",
    a: "ChatGPT/GPTs, Canva, GA4/Looker, Zapier/Make, email + CRM (HubSpot/ConvertKit/etc.), plus optional chatbots.",
  },
];

const Check = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 flex-none" aria-hidden>
    <path
      d="M20 6L9 17l-5-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Logo = () => (
  <div className="flex items-center gap-2">
    <svg viewBox="0 0 64 64" className="w-8 h-8" aria-hidden>
      <path d="M18 20c0-6 5-11 11-11 4 0 7 2 9 5" fill="none" stroke="#1F8FFF" strokeWidth="4" strokeLinecap="round"/>
      <path d="M17 44c0 6 5 11 11 11 10 0 19-9 19-19" fill="none" stroke="#1F8FFF" strokeWidth="4" strokeLinecap="round"/>
      <path d="M28 36l9-9 9 0" fill="none" stroke="#1F8FFF" strokeWidth="4" strokeLinecap="round"/>
      <path d="M46 27l0 9 9 0" fill="none" stroke="#1F8FFF" strokeWidth="4" strokeLinecap="round"/>
    </svg>
    <span className="font-semibold tracking-tight">Equalizer AI</span>
  </div>
);

const Section = ({ id, className = "", children }) => (
  <section id={id} className={`max-w-7xl mx-auto px-6 ${className}`}>{children}</section>
);

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0B0C10] text-white selection:bg-white/20">
      {/* Navigation */}
      <header className="sticky top-0 z-40 border-b border-white/10 backdrop-blur bg-[#0B0C10]/80">
        <Section className="flex items-center justify-between py-4">
          <Logo />
          <nav className="hidden md:flex items-center gap-8 text-sm text-white/80">
            <a href="#features" className="hover:text-white">Features</a>
            <a href="#packages" className="hover:text-white">Pricing</a>
            <a href="#how" className="hover:text-white">How it works</a>
            <a href="#faq" className="hover:text-white">FAQ</a>
            <a href="#contact" className="px-4 py-2 rounded-xl bg-white text-black font-medium hover:bg-white/90">Book a call</a>
          </nav>
        </Section>
      </header>

      {/* Hero */}
      <Section className="pt-16 md:pt-24 pb-12">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-sm uppercase tracking-widest text-[#1F8FFF] mb-3">AI‑Powered Marketing for Small Businesses</p>
            <h1 className="text-4xl md:text-5xl font-semibold leading-tight mb-4">
              Big‑brand results <span className="text-[#1F8FFF]">without big‑brand budgets</span>
            </h1>
            <p className="text-white/80 text-lg md:text-xl max-w-xl">
              We build AI systems that plan, write, design, and post—so small teams can compete on equal footing with enterprises.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="px-5 py-3 rounded-xl bg-[#1F8FFF] text-white font-medium hover:bg-[#1a7ae0] text-center">Book your free AI audit</a>
              <a href="#packages" className="px-5 py-3 rounded-xl border border-white/20 hover:border-white/40 text-center">See packages</a>
            </div>
            <div className="mt-6 text-sm text-white/60">
              <span>Trusted by coaches, e‑commerce shops, realtors, and local services.</span>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="lg:pl-10">
            <div className="rounded-2xl p-6 bg-white/5 border border-white/10 shadow-xl">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <Stat kpi="250%" label="More content shipped"/>
                <Stat kpi="3–5x" label="Faster production"/>
                <Stat kpi="40%" label="Avg. engagement lift"/>
                <Stat kpi="< 21d" label="Typical launch time"/>
              </div>
              <div className="mt-6 text-white/70 text-sm">
                Example metrics are representative of prior client outcomes and internal benchmarks.
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Features */}
      <Section id="features" className="py-16">
        <h2 className="text-2xl md:text-3xl font-semibold mb-8">What you get</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl p-6 bg-white/5 border border-white/10">
              <div className="w-9 h-9 rounded-full bg-[#1F8FFF]/20 flex items-center justify-center mb-4">
                <span className="text-[#1F8FFF]">★</span>
              </div>
              <h3 className="font-medium mb-2">{f.title}</h3>
              <p className="text-white/70 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* How it works */}
      <Section id="how" className="py-16">
        <h2 className="text-2xl md:text-3xl font-semibold mb-8">How it works</h2>
        <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 list-decimal list-inside">
          <li className="rounded-2xl p-6 bg-white/5 border border-white/10">
            <span className="font-semibold">Audit & Strategy</span>
            <p className="text-white/70 text-sm mt-2">We map offers, audience, and channels. Then create your AI plan.</p>
          </li>
          <li className="rounded-2xl p-6 bg-white/5 border border-white/10">
            <span className="font-semibold">Build & Train</span>
            <p className="text-white/70 text-sm mt-2">Set up automations, templates, and your brand‑trained GPT.</p>
          </li>
          <li className="rounded-2xl p-6 bg-white/5 border border-white/10">
            <span className="font-semibold">Launch & Iterate</span>
            <p className="text-white/70 text-sm mt-2">Ship content, capture leads, optimize weekly with AI insights.</p>
          </li>
          <li className="rounded-2xl p-6 bg-white/5 border border-white/10">
            <span className="font-semibold">Scale & Own</span>
            <p className="text-white/70 text-sm mt-2">We hand you the playbook and dashboards so your team can run it.</p>
          </li>
        </ol>
      </Section>

      {/* Packages */}
      <Section id="packages" className="py-16">
        <div className="flex items-end justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-semibold">Packages</h2>
          <span className="text-sm text-white/60">Monthly retainers from $1,000 for ongoing optimization.</span>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {packages.map((p) => (
            <div key={p.name} className={`rounded-2xl p-6 border ${p.popular ? "border-[#1F8FFF] bg-[#1F8FFF]/10" : "border-white/10 bg-white/5"}`}>
              {p.popular && (
                <div className="mb-3 inline-flex text-xs px-2 py-1 rounded-full bg-[#1F8FFF] text-black font-semibold">Most popular</div>
              )}
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="text-3xl font-bold mt-2">{p.price}</p>
              <p className="text-white/70 text-sm mt-2">{p.blurb}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {p.items.map((it) => (
                  <li key={it} className="flex items-start gap-2">
                    <span className="text-[#1F8FFF] mt-0.5"><Check/></span>
                    <span className="text-white/80">{it}</span>
                  </li>
                ))}
              </ul>
              <a href="#contact" className={`mt-6 inline-block w-full text-center px-4 py-3 rounded-xl font-medium ${p.popular ? "bg-[#1F8FFF] text-black hover:bg-[#1a7ae0]" : "border border-white/20 hover:border-white/40"}`}>{p.cta}</a>
            </div>
          ))}
        </div>
      </Section>

      {/* Testimonials (placeholders) */}
      <Section className="py-16">
        <div className="flex items-end justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-semibold">Client results</h2>
          <span className="text-sm text-white/60">Logos + quotes can slot in here.</span>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {["More leads, less time.", "Content engine that never sleeps.", "Finally consistent marketing."].map((quote, i) => (
            <blockquote key={i} className="rounded-2xl p-6 bg-white/5 border border-white/10 text-white/80">
              “{quote}”
              <footer className="mt-4 text-white/60 text-sm">— Small business owner</footer>
            </blockquote>
          ))}
        </div>
      </Section>

      {/* Contact / Lead form (static) */}
      <Section id="contact" className="py-16">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">Book your free AI audit</h2>
            <p className="text-white/80">Tell us a bit about your business and we’ll send a tailored plan within 48 hours.</p>
            <ul className="mt-6 space-y-2 text-sm text-white/70">
              <li className="flex gap-2 items-start"><span className="text-[#1F8FFF] mt-0.5"><Check/></span>10–15 quick questions</li>
              <li className="flex gap-2 items-start"><span className="text-[#1F8FFF] mt-0.5"><Check/></span>Actionable next steps</li>
              <li className="flex gap-2 items-start"><span className="text-[#1F8FFF] mt-0.5"><Check/></span>No hard sell—just clarity</li>
            </ul>
          </div>
          <form className="rounded-2xl p-6 bg-white/5 border border-white/10 grid grid-cols-1 gap-4">
            <div>
              <label className="text-sm text-white/70">Name</label>
              <input className="mt-1 w-full px-4 py-3 rounded-xl bg-black/30 border border-white/10 focus:outline-none focus:ring-2 focus:ring-[#1F8FFF]" placeholder="Ada Lovelace"/>
            </div>
            <div>
              <label className="text-sm text-white/70">Email</label>
              <input type="email" className="mt-1 w-full px-4 py-3 rounded-xl bg-black/30 border border-white/10 focus:outline-none focus:ring-2 focus:ring-[#1F8FFF]" placeholder="you@company.com"/>
            </div>
            <div>
              <label className="text-sm text-white/70">Website / Social</label>
              <input className="mt-1 w-full px-4 py-3 rounded-xl bg-black/30 border border-white/10 focus:outline-none focus:ring-2 focus:ring-[#1F8FFF]" placeholder="link or @handle"/>
            </div>
            <div>
              <label className="text-sm text-white/70">What do you want AI to help with?</label>
              <textarea rows={4} className="mt-1 w-full px-4 py-3 rounded-xl bg-black/30 border border-white/10 focus:outline-none focus:ring-2 focus:ring-[#1F8FFF]" placeholder="Content, leads, email, ads, analytics..."/>
            </div>
            <button className="mt-2 px-5 py-3 rounded-xl bg-[#1F8FFF] text-black font-semibold hover:bg-[#1a7ae0]">Get my audit</button>
            <p className="text-xs text-white/50">Submitting the form is a demo only; connect to your form app (Tally, Typeform, HubSpot) in production.</p>
          </form>
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq" className="py-16">
        <h2 className="text-2xl md:text-3xl font-semibold mb-8">FAQ</h2>
        <dl className="grid md:grid-cols-2 gap-6">
          {faqs.map((f) => (
            <div key={f.q} className="rounded-2xl p-6 bg-white/5 border border-white/10">
              <dt className="font-medium">{f.q}</dt>
              <dd className="text-white/70 text-sm mt-2">{f.a}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <Section className="py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/60">
          <Logo />
          <p>© {new Date().getFullYear()} Equalizer AI. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </div>
        </Section>
      </footer>
    </div>
  );
}

function Stat({ kpi, label }) {
  return (
    <div className="rounded-xl p-4 bg-black/30 border border-white/10">
      <div className="text-3xl font-semibold text-[#1F8FFF]">{kpi}</div>
      <div className="text-white/70 text-sm">{label}</div>
    </div>
  );
}
