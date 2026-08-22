import Link from "next/link";

const actions = [
  { title: "Admissions", description: "Start an online admission application for your child.", href: "/admissions/apply", cta: "Apply Now", symbol: "A" },
  { title: "Results", description: "View published student and class results when available.", href: "/results", cta: "View Results", symbol: "R" },
  { title: "Fee Payment", description: "Access online fee payment services as they become available.", href: "/fees", cta: "Pay Fees", symbol: "₹" },
];

export default function QuickActions() {
  return (
    <section id="admissions" className="avm-section bg-[var(--avm-light)]" aria-labelledby="services-heading">
      <div className="avm-container">
        <div className="max-w-2xl"><p className="avm-eyebrow">School services</p><h2 id="services-heading" className="avm-section-title">Essential services, within easy reach.</h2></div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {actions.map((action, index) => (
            <article key={action.title} className={`avm-card flex min-h-72 flex-col p-7 shadow-[0_14px_32px_rgba(16,36,63,0.06)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(16,36,63,0.12)] ${index === 0 ? "border-[var(--avm-gold)]" : ""}`}>
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--avm-navy)] text-lg font-black text-white">{action.symbol}</div>
              <h3 className="mt-7 text-2xl font-black text-[var(--avm-navy)]">{action.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{action.description}</p>
              <Link href={action.href} className="mt-auto inline-flex items-center pt-7 font-extrabold text-[var(--avm-navy)] underline decoration-[var(--avm-gold)] decoration-2 underline-offset-8 transition hover:text-[var(--avm-gold)]">{action.cta}<span aria-hidden="true" className="ml-2">→</span></Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
