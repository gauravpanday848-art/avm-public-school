import Image from "next/image";

const facilities = [
  {
    number: "01",
    title: "Learning Spaces",
    description:
      "Thoughtfully designed spaces that support focused learning, collaboration and everyday classroom experiences.",
    image: "/images/images/hero/students.jpg",
    accent: "bg-amber-50 text-amber-600",
  },
  {
    number: "02",
    title: "Science & Practical Learning",
    description:
      "Learning experiences that encourage curiosity, observation, experimentation and practical understanding.",
    image: "/images/images/hero/achievement.jpg",
    accent: "bg-sky-50 text-sky-600",
  },
  {
    number: "03",
    title: "Sports & Activities",
    description:
      "Opportunities for students to stay active, build teamwork and develop confidence through participation.",
    image: "/images/images/hero/sports.jpg",
    accent: "bg-emerald-50 text-emerald-600",
  },
  {
    number: "04",
    title: "Safe Campus",
    description:
      "A disciplined and supportive environment where students can learn, participate and grow with confidence.",
    image: "/images/images/hero/school-front.jpg",
    accent: "bg-rose-50 text-rose-600",
  },
  {
    number: "05",
    title: "Reading & Learning",
    description:
      "A learning-focused environment that encourages curiosity, reading and independent learning habits.",
    image: "/images/images/hero/activities.jpg",
    accent: "bg-violet-50 text-violet-600",
  },
  {
    number: "06",
    title: "Creative Activities",
    description:
      "Opportunities for creativity, communication, expression and collaboration beyond regular classroom learning.",
    image: "/images/images/hero/cultural.jpg",
    accent: "bg-orange-50 text-orange-600",
  },
];

export default function Facilities() {
  return (
    <section className="bg-[#f5f6f8] py-20 sm:py-24 lg:py-28">
      <div className="avm-container">

        {/* HEADER */}

        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

          <div className="max-w-3xl">

            <div className="mb-5 flex items-center gap-4">
              <span className="h-[2px] w-10 bg-[var(--avm-gold)]" />

              <span className="text-xs font-black uppercase tracking-[0.22em] text-[var(--avm-gold)]">
                Campus Facilities
              </span>
            </div>

            <h2 className="text-4xl font-black leading-[0.98] tracking-[-0.05em] text-[var(--avm-navy)] sm:text-5xl lg:text-6xl">
              Spaces that make
              <br />
              <span className="text-[var(--avm-gold)]">
                learning happen.
              </span>
            </h2>

          </div>

          <p className="max-w-md text-base leading-8 text-[var(--avm-muted)] sm:text-lg">
            Explore the spaces, activities and learning environments that
            contribute to the everyday experience of our students.
          </p>

        </div>

        {/* FEATURED FACILITY */}

        <div className="mt-14 grid overflow-hidden rounded-[32px] border border-slate-200 bg-white lg:grid-cols-[1.1fr_0.9fr]">

          {/* LARGE IMAGE */}

          <div className="relative min-h-[340px] overflow-hidden lg:min-h-[470px]">

            <Image
              src="/images/images/hero/sports.jpg"
              alt="AVM Public School sports and student activities"
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover transition duration-700 hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            <div className="absolute bottom-7 left-7 right-7">

              <div className="text-xs font-black uppercase tracking-[0.2em] text-white/75">
                Featured Facility
              </div>

              <h3 className="mt-2 text-3xl font-black text-white sm:text-4xl">
                Sports & Activities
              </h3>

              <p className="mt-2 max-w-lg text-sm leading-6 text-white/75">
                Encouraging participation, teamwork, discipline and confidence
                beyond the classroom.
              </p>

            </div>

          </div>

          {/* FEATURE DESCRIPTION */}

          <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">

            <div className="text-xs font-black uppercase tracking-[0.18em] text-[var(--avm-gold)]">
              Campus Experience
            </div>

            <h3 className="mt-4 text-3xl font-black leading-tight tracking-[-0.035em] text-[var(--avm-navy)]">
              A place to learn,
              <br />
              explore and participate.
            </h3>

            <p className="mt-5 text-sm leading-7 text-[var(--avm-muted)] sm:text-base">
              A strong school experience depends on more than academic
              lessons. Students need opportunities to participate, interact,
              explore their interests and build confidence.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3">

              <div className="rounded-2xl bg-amber-50 p-4">
                <div className="text-sm font-black text-amber-700">
                  Learning
                </div>
                <div className="mt-1 text-xs text-amber-700/70">
                  Focus & curiosity
                </div>
              </div>

              <div className="rounded-2xl bg-emerald-50 p-4">
                <div className="text-sm font-black text-emerald-700">
                  Activity
                </div>
                <div className="mt-1 text-xs text-emerald-700/70">
                  Participation
                </div>
              </div>

              <div className="rounded-2xl bg-sky-50 p-4">
                <div className="text-sm font-black text-sky-700">
                  Teamwork
                </div>
                <div className="mt-1 text-xs text-sky-700/70">
                  Collaboration
                </div>
              </div>

              <div className="rounded-2xl bg-violet-50 p-4">
                <div className="text-sm font-black text-violet-700">
                  Growth
                </div>
                <div className="mt-1 text-xs text-violet-700/70">
                  Confidence
                </div>
              </div>

            </div>

          </div>

        </div>

        {/* FACILITY GRID */}

        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">

          {facilities.slice(0, 6).map((facility) => (
            <article
              key={facility.number}
              className="group overflow-hidden rounded-[28px] border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_24px_60px_rgba(15,35,65,0.10)]"
            >

              {/* IMAGE */}

              <div className="relative aspect-[16/10] overflow-hidden">

                <Image
                  src={facility.image}
                  alt={facility.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

                <div className="absolute left-5 top-5">
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl text-sm font-black shadow-sm ${facility.accent}`}
                  >
                    {facility.number}
                  </span>
                </div>

              </div>

              {/* CONTENT */}

              <div className="p-6">

                <div className="flex items-start justify-between gap-4">

                  <h3 className="text-xl font-black text-[var(--avm-navy)]">
                    {facility.title}
                  </h3>

                  <span className="text-xl text-slate-300 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[var(--avm-gold)]">
                    ↗
                  </span>

                </div>

                <p className="mt-3 text-sm leading-7 text-[var(--avm-muted)]">
                  {facility.description}
                </p>

                <div className="mt-6 h-1 w-8 rounded-full bg-[var(--avm-gold)] transition-all duration-500 group-hover:w-16" />

              </div>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}