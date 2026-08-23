import Link from "next/link";

const footerLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Academics", href: "/academics" },
  { name: "Admissions", href: "/admissions" },
  { name: "Campus Life", href: "/campus-life" },
  { name: "Facilities", href: "/facilities" },
  { name: "Gallery", href: "/gallery" },
  { name: "News", href: "/news" },
  { name: "Fee Payment", href: "/fee-payment" },
  { name: "Contact", href: "/contact" },
];

const portalLinks = [
  { name: "Parent Login", href: "/login/parent" },
  { name: "Teacher Login", href: "/login/teacher" },
  { name: "Student Login", href: "/login/student" },
  { name: "Apply Now", href: "/admissions/apply" },
  { name: "Results", href: "/results" },
  { name: "Notice Board", href: "/notice" },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[var(--avm-navy-dark)] py-14 text-white"
    >
      <div className="avm-container">

        {/* MAIN FOOTER */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">

          {/* SCHOOL INFO */}
          <div>
            <Link
              href="/"
              className="inline-block text-xl font-black tracking-tight"
            >
              AVM PUBLIC SCHOOL
            </Link>

            <p className="mt-2 text-xs font-bold tracking-[0.24em] text-[var(--avm-gold-light)]">
              KATIHAR
            </p>

            <p className="mt-5 max-w-xs leading-7 text-slate-300">
              A school experience that values learning, character and each
              student&apos;s individual journey.
            </p>

            <Link
              href="/admissions/apply"
              className="mt-6 inline-flex rounded-full bg-[var(--avm-gold)] px-5 py-3 text-sm font-black text-[var(--avm-navy)] transition hover:brightness-105"
            >
              Apply Now →
            </Link>
          </div>

          {/* EXPLORE */}
          <div>
            <h2 className="text-sm font-black uppercase tracking-[0.16em] text-[var(--avm-gold-light)]">
              Explore
            </h2>

            <nav
              aria-label="Footer navigation"
              className="mt-5 grid gap-3"
            >
              {footerLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="w-fit text-slate-200 transition hover:translate-x-1 hover:text-[var(--avm-gold-light)]"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* PARENT / PORTALS */}
          <div>
            <h2 className="text-sm font-black uppercase tracking-[0.16em] text-[var(--avm-gold-light)]">
              Parent &amp; Portals
            </h2>

            <nav
              aria-label="Portal navigation"
              className="mt-5 grid gap-3"
            >
              {portalLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="w-fit text-slate-200 transition hover:translate-x-1 hover:text-[var(--avm-gold-light)]"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* CONTACT */}
          <address className="not-italic">

            <h2 className="text-sm font-black uppercase tracking-[0.16em] text-[var(--avm-gold-light)]">
              Contact
            </h2>

            <a
              className="mt-5 block w-fit text-lg font-bold transition hover:text-[var(--avm-gold-light)]"
              href="tel:+919431096501"
            >
              +91 94310 96501
            </a>

            <a
              className="mt-3 block w-fit break-all text-slate-200 transition hover:text-white"
              href="mailto:enquiry@avmpublicschool.in"
            >
              enquiry@avmpublicschool.in
            </a>

            <p className="mt-4 max-w-sm leading-7 text-slate-300">
              Amla-Tola Road &amp; Power House Road,
              <br />
              Katihar, Bihar - 854105
            </p>

          </address>

        </div>

        {/* BOTTOM BAR */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-6 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">

          <p>
            © {new Date().getFullYear()} AVM Public School, Katihar.
            All rights reserved.
          </p>

          <div className="flex flex-wrap gap-5">
            <Link
              href="/privacy"
              className="transition hover:text-white"
            >
              Privacy
            </Link>

            <Link
              href="/terms"
              className="transition hover:text-white"
            >
              Terms
            </Link>
          </div>

        </div>

      </div>
    </footer>
  );
}