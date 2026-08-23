import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import AcademicRecord from "@/components/AcademicRecord";
import Facilities from "@/components/Facilities";
import Navbar from "@/components/Navbar";
import NoticeBoard from "@/components/NoticeBoard";
import SchoolAchievements from "@/components/SchoolAchievements";
import SchoolIntro from "@/components/SchoolIntro";
import StudentLife from "@/components/StudentLife";
import WhyChooseAVM from "@/components/WhyChooseAVM";
import Link from "next/link";

const quickActions = [
  {
    title: "Fee Payment",
    description: "Pay school fees online",
    href: "/fee-payment",
    icon: "₹",
  },
  {
    title: "Results",
    description: "Check academic results",
    href: "/results",
    icon: "R",
  },
  {
    title: "Admission",
    description: "Apply online",
    href: "/admissions/apply",
    icon: "A",
  },
  {
    title: "Notice Board",
    description: "Latest school updates",
    href: "/notice",
    icon: "N",
  },
  {
    title: "Contact Us",
    description: "Get in touch with school",
    href: "/contact",
    icon: "C",
  },
];

function QuickActions() {
  return (
    <section className="bg-[var(--avm-cream)] px-4 py-10 sm:px-6 lg:px-8">
      <div className="avm-container">

        <div className="mb-6">
          <div className="text-xs font-black uppercase tracking-[0.22em] text-[var(--avm-gold)]">
            Quick Actions
          </div>

          <h2 className="mt-2 text-3xl font-black tracking-[-0.04em] text-[var(--avm-navy)] sm:text-4xl">
            What do you need?
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {quickActions.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className="group rounded-[22px] border border-[var(--avm-border)] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--avm-gold)] hover:shadow-[0_18px_45px_rgba(15,35,65,0.10)]"
            >
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--avm-cream)] text-lg font-black text-[var(--avm-navy)] transition-all duration-300 group-hover:bg-[var(--avm-gold)]">
                {action.icon}
              </div>

              <h3 className="mt-4 text-sm font-black text-[var(--avm-navy)]">
                {action.title}
              </h3>

              <p className="mt-1 text-xs leading-5 text-[var(--avm-muted)]">
                {action.description}
              </p>

              <div className="mt-4 text-xs font-black text-[var(--avm-gold)]">
                Open →
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}

function FeePayment() {
  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="avm-container">

        <div className="overflow-hidden rounded-[30px] bg-[var(--avm-gold)]">

          <div className="grid lg:grid-cols-[1fr_auto] lg:items-center">

            <div className="p-7 sm:p-10 lg:p-12">

              <div className="text-xs font-black uppercase tracking-[0.22em] text-[var(--avm-navy)]/65">
                Fee Payment
              </div>

              <h2 className="mt-3 max-w-2xl text-3xl font-black leading-tight tracking-[-0.04em] text-[var(--avm-navy)] sm:text-4xl">
                Pay school fees online.
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--avm-navy)]/70 sm:text-base">
                Parents can pay school fees online and access payment history
                and receipts from one place.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/fee-payment"
                  className="inline-flex rounded-full bg-[var(--avm-navy)] px-6 py-3 text-sm font-black text-white transition hover:opacity-90"
                >
                  Pay School Fee →
                </Link>

                <Link
                  href="/login/parent"
                  className="inline-flex rounded-full border border-[var(--avm-navy)]/20 px-6 py-3 text-sm font-black text-[var(--avm-navy)] transition hover:bg-white"
                >
                  Parent Login
                </Link>
              </div>

            </div>

            <div className="hidden px-10 lg:block">
              <div className="grid h-32 w-32 place-items-center rounded-full bg-[var(--avm-navy)] text-5xl font-black text-white">
                ₹
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      {/* ACCESSIBILITY */}
      <a href="#main-content" className="avm-skip-link">
        Skip to main content
      </a>

      {/* =====================================================
          01. NAVBAR
      ===================================================== */}
      <Navbar />

      <main id="main-content">

        {/* =====================================================
            02. ADMISSION OPEN
        ===================================================== */}
        <Hero />

        {/* =====================================================
            03. WHY CHOOSE AVM
        ===================================================== */}
        <WhyChooseAVM />

        {/* =====================================================
            04. IMPORTANT NOTICES
        ===================================================== */}
        <NoticeBoard />

        {/* =====================================================
            05. ACADEMIC RESULTS
        ===================================================== */}
        <AcademicRecord />

        {/* =====================================================
            06. CAMPUS FACILITIES
        ===================================================== */}
        <Facilities />

        {/* =====================================================
            07. QUICK ACTIONS
        ===================================================== */}
        <QuickActions />

        {/* =====================================================
            08. SCHOOL ACHIEVEMENTS
        ===================================================== */}
        <SchoolAchievements />

        {/* =====================================================
            09. FEE PAYMENT
        ===================================================== */}
        <FeePayment />

        {/* =====================================================
            10. STUDENT LIFE
        ===================================================== */}
        <StudentLife />

        {/* =====================================================
            11. ABOUT AVM
            Short school introduction after the important
            parent-focused sections.
        ===================================================== */}
        <SchoolIntro />

        {/* =====================================================
            12. FINAL ADMISSION CTA
        ===================================================== */}
        <section className="px-4 py-10 sm:px-6 lg:px-8">
          <div className="avm-container">

            <div className="overflow-hidden rounded-[30px] bg-[var(--avm-navy)] p-7 text-white sm:p-10 lg:p-12">

              <div className="max-w-3xl">

                <div className="text-xs font-black uppercase tracking-[0.22em] text-[var(--avm-gold)]">
                  Admissions Open 2026-27
                </div>

                <h2 className="mt-4 text-3xl font-black leading-tight tracking-[-0.04em] sm:text-4xl lg:text-5xl">
                  Give your child
                  <span className="text-[var(--avm-gold)]">
                    {" "}the right start.
                  </span>
                </h2>

                <p className="mt-4 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
                  Start the admission process online or contact AVM Public
                  School, Katihar for more information.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">

                  <Link
                    href="/admissions/apply"
                    className="inline-flex rounded-full bg-[var(--avm-gold)] px-6 py-3 text-sm font-black text-[var(--avm-navy)]"
                  >
                    Apply Now →
                  </Link>

                  <Link
                    href="/contact"
                    className="inline-flex rounded-full border border-white/20 px-6 py-3 text-sm font-black text-white transition hover:bg-white hover:text-[var(--avm-navy)]"
                  >
                    Contact School
                  </Link>

                </div>

              </div>

            </div>

          </div>
        </section>

      </main>

      {/* 13. FOOTER */}
      <Footer />
    </>
  );
}