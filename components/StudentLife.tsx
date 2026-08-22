import Image from "next/image";

const activities = [
  {
    title: "Learning Beyond Classroom",
    category: "Student Activities",
    description:
      "Students learn through participation, teamwork, practical experiences and activities beyond everyday lessons.",
    image: "/images/images/hero/students.jpg",
  },
  {
    title: "Creative Expression",
    category: "Creativity",
    description:
      "Students explore creativity, communication and self-expression through different activities.",
    image: "/images/images/hero/activities.jpg",
  },
  {
    title: "Sports & Team Spirit",
    category: "Sports",
    description:
      "Building confidence, discipline and teamwork through sports and physical activities.",
    image: "/images/images/hero/sports.jpg",
  },
  {
    title: "School Events",
    category: "Cultural Life",
    description:
      "Cultural programmes and school events create memorable experiences for students.",
    image: "/images/images/hero/cultural.jpg",
  },
  {
    title: "Student Achievements",
    category: "Achievements",
    description:
      "Students get opportunities to participate, achieve and celebrate their progress.",
    image: "/images/images/hero/achievement.jpg",
  },
];

export default function StudentLife() {
  return (
    <section className="overflow-hidden bg-[var(--avm-cream)] py-16 sm:py-20 lg:py-24">
      <div className="avm-container min-w-0">

        {/* HEADER */}
        <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.7fr)] lg:items-end">

          <div className="min-w-0">

            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[var(--avm-gold)] sm:w-10" />

              <span className="text-xs font-black uppercase tracking-[0.22em] text-[var(--avm-gold)]">
                Student Life
              </span>
            </div>

            <h2 className="max-w-4xl text-4xl font-black leading-[0.95] tracking-[-0.05em] text-[var(--avm-navy)] sm:text-5xl md:text-6xl lg:text-7xl">
              More than classrooms.
              <br />
              <span className="text-[var(--avm-gold)]">
                More ways to grow.
              </span>
            </h2>

          </div>

          <p className="max-w-xl text-base leading-7 text-[var(--avm-muted)] sm:text-lg sm:leading-8">
            School life at AVM is about discovering interests, building
            confidence, working with others and creating experiences students
            remember.
          </p>

        </div>

        {/* FEATURED EXPERIENCE */}
        <div className="mt-10 grid min-w-0 gap-5 lg:grid-cols-12 lg:mt-12">

          {/* MAIN STUDENT IMAGE */}
          <article className="group relative min-w-0 overflow-hidden rounded-[26px] lg:col-span-7 lg:rounded-[32px]">

            <div className="relative aspect-[4/3] min-h-[360px] sm:min-h-[460px] lg:aspect-auto lg:h-full lg:min-h-[560px]">

              <Image
                src={activities[0].image}
                alt="Students participating in activities at AVM Public School"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:p-10">

                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/75 sm:text-xs">
                  {activities[0].category}
                </span>

                <h3 className="mt-3 max-w-xl text-3xl font-black leading-tight tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
                  Learning beyond
                  <br className="hidden sm:block" />
                  the classroom.
                </h3>

                <p className="mt-3 max-w-lg text-sm leading-6 text-white/75 sm:text-base">
                  {activities[0].description}
                </p>

                <div className="mt-6 inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 text-sm font-black text-[var(--avm-navy)] transition duration-300 group-hover:bg-[var(--avm-gold)] group-hover:text-white">
                  Explore student life
                  <span>↗</span>
                </div>

              </div>

            </div>

          </article>

          {/* RIGHT SIDE */}
          <div className="grid min-w-0 gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">

            {/* CREATIVE */}
            <ActivityCard activity={activities[1]} />

            {/* SPORTS */}
            <ActivityCard activity={activities[2]} />

          </div>

        </div>

        {/* SECONDARY EXPERIENCES */}
        <div className="mt-5 grid min-w-0 gap-5 sm:grid-cols-2 lg:grid-cols-12">

          {/* CULTURAL */}
          <ActivityCard
            activity={activities[3]}
            className="lg:col-span-5"
          />

          {/* ACHIEVEMENT */}
          <ActivityCard
            activity={activities[4]}
            className="lg:col-span-7"
          />

        </div>

        {/* BOTTOM HIGHLIGHTS */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">

          <div className="rounded-2xl border border-[var(--avm-border)] bg-white p-5">
            <div className="text-xs font-black uppercase tracking-[0.16em] text-[var(--avm-gold)]">
              01
            </div>

            <h3 className="mt-3 font-black text-[var(--avm-navy)]">
              Learn
            </h3>

            <p className="mt-2 text-sm leading-6 text-[var(--avm-muted)]">
              Explore ideas beyond everyday classroom lessons.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--avm-border)] bg-white p-5">
            <div className="text-xs font-black uppercase tracking-[0.16em] text-[var(--avm-gold)]">
              02
            </div>

            <h3 className="mt-3 font-black text-[var(--avm-navy)]">
              Participate
            </h3>

            <p className="mt-2 text-sm leading-6 text-[var(--avm-muted)]">
              Take part in sports, cultural and creative activities.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--avm-border)] bg-white p-5">
            <div className="text-xs font-black uppercase tracking-[0.16em] text-[var(--avm-gold)]">
              03
            </div>

            <h3 className="mt-3 font-black text-[var(--avm-navy)]">
              Grow
            </h3>

            <p className="mt-2 text-sm leading-6 text-[var(--avm-muted)]">
              Build confidence, teamwork and individual strengths.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   REUSABLE ACTIVITY CARD
--------------------------------------------------------- */

function ActivityCard({
  activity,
  className = "",
}: {
  activity: {
    title: string;
    category: string;
    description: string;
    image: string;
  };
  className?: string;
}) {
  return (
    <article
      className={`group relative min-w-0 overflow-hidden rounded-[26px] ${className}`}
    >
      <div className="relative aspect-[16/9] min-h-[230px] sm:min-h-[250px] lg:min-h-[260px]">

        <Image
          src={activity.image}
          alt={activity.title}
          fill
          sizes="(max-width: 1024px) 100vw, 42vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">

          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/70">
            {activity.category}
          </span>

          <h3 className="mt-2 text-2xl font-black leading-tight text-white sm:text-3xl">
            {activity.title}
          </h3>

          <p className="mt-2 max-w-lg text-sm leading-6 text-white/70">
            {activity.description}
          </p>

          <span className="mt-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-sm font-black text-[var(--avm-navy)] transition duration-300 group-hover:bg-[var(--avm-gold)] group-hover:text-white">
            ↗
          </span>

        </div>

      </div>
    </article>
  );
}