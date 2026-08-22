import Link from "next/link";

const highlights = [
  {
    number: "01",
    title: "Academic Focus",
    description: "Strong foundations and meaningful learning.",
  },
  {
    number: "02",
    title: "Holistic Growth",
    description: "Confidence, character and practical skills.",
  },
];

export default function SchoolIntro() {
  return (
    <section className="relative overflow-hidden bg-[var(--avm-cream)] py-20 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 select-none text-[180px] font-black leading-none tracking-[-0.08em] text-[var(--avm-navy)]/[0.025] sm:text-[240px]"
      >
        AVM
      </div>

      <div className="avm-container relative z-10">

        {/* SECTION LABEL */}

        <div className="mb-7 flex items-center gap-4">
          <span className="h-[2px] w-10 bg-[var(--avm-gold)]" />

          <span className="text-xs font-black uppercase tracking-[0.22em] text-[var(--avm-gold)] sm:text-sm">
            Welcome to AVM
          </span>
        </div>

        {/* CONTENT */}

        <div className="grid items-start gap-12 lg:grid-cols-[1fr_380px] lg:gap-20">

          {/* LEFT */}

          <div>

            <h2 className="max-w-4xl text-4xl font-black leading-[0.98] tracking-[-0.055em] text-[var(--avm-navy)] sm:text-5xl lg:text-6xl">
              A thoughtful foundation
              <br />
              for every learner.
            </h2>

            <div className="mt-8 grid gap-6 md:grid-cols-2">

              <p className="text-base leading-8 text-[var(--avm-muted)] sm:text-lg">
                AVM Public School, Katihar provides a learning environment
                where students are encouraged to grow with curiosity,
                confidence and a strong sense of responsibility.
              </p>

              <p className="text-base leading-8 text-[var(--avm-muted)] sm:text-lg">
                We believe a meaningful school experience brings together
                academic learning, practical exploration, communication and
                the values that help young people grow.
              </p>

            </div>

            {/* HIGHLIGHT */}

            <div className="mt-8 max-w-3xl border-l-2 border-[var(--avm-gold)] pl-5 sm:pl-6">
              <p className="text-lg font-semibold leading-8 text-[var(--avm-navy)] sm:text-xl">
                Learning with purpose, care and room to discover individual
                strengths.
              </p>
            </div>

            {/* BUTTONS */}

            <div className="mt-9 flex flex-wrap gap-3">

              <Link
                href="/about"
                className="avm-button avm-button-primary"
              >
                Know About AVM →
              </Link>

              <Link
                href="/admissions/apply"
                className="avm-button avm-button-secondary border border-[var(--avm-border)]"
              >
                Start Admission
              </Link>

            </div>

          </div>

          {/* RIGHT CARDS */}

          <div className="space-y-4">

            {highlights.map((item) => (
              <div
                key={item.number}
                className="group relative overflow-hidden rounded-[24px] border border-[var(--avm-border)] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--avm-gold)] hover:shadow-xl"
              >

                <div className="flex items-start justify-between">

                  <span className="text-3xl font-black tracking-[-0.04em] text-[var(--avm-navy)]">
                    {item.number}
                  </span>

                  <span className="text-xl text-slate-300 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[var(--avm-gold)]">
                    ↗
                  </span>

                </div>

                <h3 className="mt-7 text-lg font-black text-[var(--avm-navy)]">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-[var(--avm-muted)]">
                  {item.description}
                </p>

                <div className="absolute bottom-0 left-0 h-1 w-0 bg-[var(--avm-gold)] transition-all duration-500 group-hover:w-full" />

              </div>
            ))}

            {/* PROMISE CARD */}

            <div className="rounded-[24px] bg-[var(--avm-navy)] p-7 text-white">

              <div className="text-xs font-black uppercase tracking-[0.2em] text-[var(--avm-gold)]">
                Our Promise
              </div>

              <p className="mt-4 text-xl font-bold leading-8">
                Learn with purpose.
                <br />
                Grow with confidence.
              </p>

              <div className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-white/50">
                AVM Public School • Katihar
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}