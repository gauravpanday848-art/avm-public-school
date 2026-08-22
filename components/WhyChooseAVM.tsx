const features = [
  { title: "Academic Excellence", description: "Learning experiences designed to build strong foundations, clear thinking and a lasting interest in knowledge.", icon: "01" },
  { title: "Holistic Development", description: "Opportunities to develop confidence, communication, creativity, discipline and a sense of responsibility.", icon: "02" },
  { title: "Safe & Supportive Environment", description: "A school experience centred on encouragement, respect and the wellbeing of every learner.", icon: "03" },
  { title: "Practical & Modern Learning", description: "Meaningful activities and exploration that help students connect classroom ideas with the world around them.", icon: "04" },
];

export default function WhyChooseAVM() {
  return (
    <section id="why-avm" className="avm-section bg-[var(--avm-cream)]" aria-labelledby="why-heading">
      <div className="avm-container">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div><p className="avm-eyebrow">The AVM approach</p><h2 id="why-heading" className="avm-section-title">Learning that looks beyond the classroom.</h2><p className="avm-section-description">An education that supports both academic progress and the skills students need to grow as capable, considerate individuals.</p></div>
          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((feature) => (
              <article key={feature.title} className="rounded-3xl border border-[var(--avm-border)] bg-white p-6 shadow-[0_10px_26px_rgba(16,36,63,0.05)]">
                <div className="flex items-center gap-4"><span className="grid h-10 w-10 place-items-center rounded-full border border-[var(--avm-gold)] text-xs font-black tracking-wider text-[var(--avm-navy)]">{feature.icon}</span><div className="h-px flex-1 bg-[var(--avm-border)]" /></div>
                <h3 className="mt-6 text-xl font-black text-[var(--avm-navy)]">{feature.title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
