export default function Home() {
  const faqs = [
    {
      q: "Which Stripe data does this analyze?",
      a: "It reads your Stripe charges, subscriptions, and customer records to group revenue by the month or quarter each customer first paid."
    },
    {
      q: "Do you store my Stripe secret key?",
      a: "No. Your key is used only in your browser session to fetch data directly from Stripe's API. Nothing is persisted on our servers."
    },
    {
      q: "What metrics are included?",
      a: "Monthly cohort revenue, retention rates by cohort age, MRR churn, and expansion revenue — all in an interactive heatmap table."
    }
  ];

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          SaaS Analytics
        </span>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Understand Your Revenue<br />
          <span className="text-[#58a6ff]">Cohort by Cohort</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Connect your Stripe account and instantly see which signup cohorts retain best,
          where churn spikes, and how expansion revenue compounds over time.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Get Access — $19/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">Cancel anytime. No Stripe data stored.</p>
      </section>

      {/* Feature highlights */}
      <section className="grid grid-cols-1 gap-4 mb-20 sm:grid-cols-3">
        {[
          { title: "Cohort Heatmap", desc: "Revenue retention by signup month or quarter at a glance." },
          { title: "Churn Metrics", desc: "Track MRR churn rate and lost revenue per cohort over time." },
          { title: "Expansion MRR", desc: "See upsell and expansion revenue layered into each cohort." }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <h3 className="text-white font-semibold mb-1">{f.title}</h3>
            <p className="text-[#8b949e] text-sm">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-3">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$19</p>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-left text-sm text-[#c9d1d9] space-y-2 mb-8">
            {[
              "Full cohort heatmap",
              "Monthly & quarterly views",
              "Churn + expansion metrics",
              "Unlimited Stripe accounts",
              "CSV export"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Start Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="text-white font-semibold mb-2">{faq.q}</h3>
              <p className="text-[#8b949e] text-sm">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs mt-20">
        &copy; {new Date().getFullYear()} Stripe Revenue Cohort Analyzer. All rights reserved.
      </footer>
    </main>
  );
}
