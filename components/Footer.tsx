import Link from "next/link";

const footerLinks = [{ name: "About", href: "#about" }, { name: "Admissions", href: "#admissions" }, { name: "School services", href: "#admissions" }, { name: "Why AVM", href: "#why-avm" }];

export default function Footer() {
  return (
    <footer id="contact" className="bg-[var(--avm-navy-dark)] py-14 text-white">
      <div className="avm-container grid gap-10 md:grid-cols-[1fr_0.9fr_1fr]">
        <div><p className="text-xl font-black tracking-tight">AVM PUBLIC SCHOOL</p><p className="mt-2 text-xs font-bold tracking-[0.24em] text-[var(--avm-gold-light)]">KATIHAR</p><p className="mt-5 max-w-xs leading-7 text-slate-300">A school experience that values learning, character and each student&apos;s individual journey.</p></div>
        <div><h2 className="text-sm font-black uppercase tracking-[0.16em] text-[var(--avm-gold-light)]">Explore</h2><nav aria-label="Footer navigation" className="mt-5 grid gap-3">{footerLinks.map((link) => <Link key={link.name} href={link.href} className="w-fit text-slate-200 transition hover:text-white">{link.name}</Link>)}</nav></div>
        <address className="not-italic"><h2 className="text-sm font-black uppercase tracking-[0.16em] text-[var(--avm-gold-light)]">Contact</h2><a className="mt-5 block w-fit text-lg font-bold hover:text-[var(--avm-gold-light)]" href="tel:+919431096501">+91 94310 96501</a><a className="mt-3 block w-fit text-slate-200 hover:text-white" href="mailto:enquiry@avmpublicschool.in">enquiry@avmpublicschool.in</a><p className="mt-4 max-w-sm leading-7 text-slate-300">Amla-Tola Road &amp; Power House Road, Katihar, Bihar – 854105</p></address>
      </div>
      <div className="avm-container mt-12 border-t border-white/15 pt-6 text-sm text-slate-400">© {new Date().getFullYear()} AVM Public School, Katihar. All rights reserved.</div>
    </footer>
  );
}
