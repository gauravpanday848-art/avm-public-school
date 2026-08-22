import Image from "next/image";

const achievements = [
  {
    number: "01",
    title: "Academic Performance",
    description:
      "A focused learning environment designed to help students build strong academic foundations and perform with confidence.",
    tag: "Academics",
  },
  {
    number: "02",
    title: "Student Participation",
    description:
      "Students are encouraged to take part in academic, cultural, sports and co-curricular activities.",
    tag: "Students",
  },
  {
    number: "03",
    title: "Beyond the Classroom",
    description:
      "Learning extends through activities, practical experiences, teamwork and opportunities to discover individual strengths.",
    tag: "Growth",
  },
  {
    number: "04",
    title: "School Milestones",
    description:
      "A growing record of student achievements, school activities and important milestones can be showcased here.",
    tag: "Milestones",
  },
];

export default function SchoolAchievements() {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="avm-container">

        {/* HEADER */}

        <div className="grid gap-8 lg:grid-cols-[1fr_420px] lg:items-end">

          <div>
            <div className="mb-6 flex items-center gap-4">
              <span className="h-[2px] w-10 bg-[var(--avm-gold)]" />

              <span className="text-xs font-black uppercase tracking-[0.22em] text-[var(--avm-gold)]">
                School Achievements
              </span>
            </div>

            <h2 className="text-4xl font-black leading-[0.98] tracking-[-0.05em] text-[var(--avm-navy)] sm:text-5xl lg:text-6xl">
              Progress worth
              <br />
              <span className="text-[var(--avm-gold)]">
                celebrating.
              </span>
            </h2>
          </div>

          <p className="text-base leading-8 text-[var(--avm-muted)] sm:text-lg">
            From academic progress to student participation, every milestone
            reflects the learning, effort and growth of our students.
          </p>

        </div>

        {/* FEATURED ACHIEVEMENT */}

        <div className="mt-12 grid overflow-hidden rounded-[32px] border border-[var(--avm-border)] bg-[var(--avm-cream)] lg:grid-cols-[1.05fr_0.95fr]">

          {/* IMAGE */}

          <div className="relative min-h-[360px] overflow-hidden lg:min-h-[500px]">

            <Image
              src="/images/images/hero/achievement.jpg"
              alt="AVM Public School student achievement"
              fill
              priority={false}
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover transition duration-700 hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

            <div className="absolute bottom-7 left-7 right-7">

              <div className="text-xs font-black uppercase tracking-[0.2em] text-white/75">
                AVM Student Journey
              </div>

              <div className="mt-2 max-w-lg text-2xl font-black leading-tight text-white sm:text-3xl">
                Every achievement starts with a student willing to learn,
                participate and grow.
              </div>

            </div>

          </div>

          {/* FEATURE CONTENT */}

          <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">

            <div className="text-xs font-black uppercase tracking-[0.18em] text-[var(--avm-gold)]">
              More than a result
            </div>

            <h3 className="mt-4 text-3xl font-black leading-tight tracking-[-0.035em] text-[var(--avm-navy)] sm:text-4xl">
              Achievement is
              <br />
              part of the journey.
            </h3>

            <p className="mt-5 text-sm leading-7 text-[var(--avm-muted)] sm:text-base">
              Academic progress, participation, creativity and teamwork all
              contribute to the development of confident and capable students.
            </p>

            {/* QUICK POINTS */}

            <div className="mt-8 space-y-4">

              {[
                "Academic growth",
                "Student participation",
                "Activities & competitions",
                "Personal development",
              ].map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-3"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--avm-gold)] text-xs font-black text-[var(--avm-navy)]">
                    ✓
                  </span>

                  <span className="text-sm font-bold text-[var(--avm-navy)]">
                    {point}
                  </span>
                </div>
              ))}

            </div>

          </div>

        </div>

        {/* ACHIEVEMENT CARDS */}

        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">

          {achievements.map((item) => (
            <article
              key={item.number}
              className="group relative overflow-hidden rounded-[24px] border border-[var(--avm-border)] bg-[var(--avm-cream)] p-7 transition-all duration-300 hover:-translate-y-2 hover:bg-white hover:shadow-[0_20px_50px_rgba(15,35,65,0.10)]"
            >

              <div className="flex items-center justify-between">

                <span className="text-3xl font-black tracking-[-0.04em] text-[var(--avm-navy)]">
                  {item.number}
                </span>

                <span className="rounded-full border border-[var(--avm-border)] bg-white px-3 py-1 text-[10px] font-black uppercase tracking-wider text-[var(--avm-gold)]">
                  {item.tag}
                </span>

              </div>

              <h3 className="mt-9 text-xl font-black text-[var(--avm-navy)]">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[var(--avm-muted)]">
                {item.description}
              </p>

              <div className="mt-7 flex items-center gap-2 text-sm font-black text-[var(--avm-navy)]">
                Explore

                <span className="transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </div>

              <div className="absolute bottom-0 left-0 h-1 w-0 bg-[var(--avm-gold)] transition-all duration-500 group-hover:w-full" />

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}