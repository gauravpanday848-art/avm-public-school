"use client";

import { useState } from "react";
import Link from "next/link";

type DropdownItem = {
  name: string;
  href: string;
};

type NavItem = {
  name: string;
  href: string;
  dropdown?: DropdownItem[];
};

const navItems: NavItem[] = [
  {
    name: "About",
    href: "/about",
    dropdown: [
      { name: "About AVM", href: "/about" },
      { name: "Principal's Message", href: "/about/principal-message" },
      { name: "Vision & Mission", href: "/about/vision-mission" },
      { name: "Why Choose AVM", href: "/about/why-choose-avm" },
    ],
  },

  {
    name: "Academics",
    href: "/academics",
    dropdown: [
      { name: "Classes 1–10", href: "/academics/classes" },
      { name: "Academic Record", href: "/results" },
      { name: "Examination", href: "/academics/examination" },
      { name: "Academic Calendar", href: "/academics/calendar" },
    ],
  },

  {
    name: "Admissions",
    href: "/admissions",
    dropdown: [
      { name: "Admission Process", href: "/admissions" },
      { name: "Apply Online", href: "/admissions/apply" },
      { name: "Required Documents", href: "/admissions/documents" },
      { name: "Fee Structure", href: "/admissions/fees" },
    ],
  },

  {
    name: "Campus Life",
    href: "/campus-life",
    dropdown: [
      { name: "Student Life", href: "/campus-life" },
      { name: "Activities", href: "/campus-life/activities" },
      { name: "Sports", href: "/campus-life/sports" },
      { name: "Cultural Events", href: "/campus-life/cultural" },
      { name: "Achievements", href: "/achievements" },
    ],
  },

  {
    name: "Facilities",
    href: "/facilities",
    dropdown: [
      { name: "All Facilities", href: "/facilities" },
      { name: "Classrooms", href: "/facilities/classrooms" },
      { name: "Science & Labs", href: "/facilities/labs" },
      { name: "Library", href: "/facilities/library" },
      { name: "Sports Facilities", href: "/facilities/sports" },
    ],
  },

  {
    name: "Gallery",
    href: "/gallery",
    dropdown: [
      { name: "School Gallery", href: "/gallery" },
      { name: "Student Activities", href: "/gallery/activities" },
      { name: "Sports Gallery", href: "/gallery/sports" },
      { name: "Events Gallery", href: "/gallery/events" },
    ],
  },

  {
    name: "News",
    href: "/news",
    dropdown: [
      { name: "Latest News", href: "/news" },
      { name: "School Notices", href: "/notice" },
      { name: "Examination Notices", href: "/news/examination" },
      { name: "Events", href: "/news/events" },
    ],
  },

  // DIRECT CLICKABLE FEE PAYMENT
  {
    name: "Fee Payment",
    href: "/fee-payment",
  },

  {
    name: "Contact",
    href: "/contact",
    dropdown: [
      { name: "Contact School", href: "/contact" },
      { name: "Location", href: "/contact/location" },
      { name: "Enquiry", href: "/contact/enquiry" },
      { name: "Send Message", href: "/contact/message" },
    ],
  },
];

const loginItems: DropdownItem[] = [
  {
    name: "Parent Login",
    href: "/parent/login",
  },
  {
    name: "Teacher Login",
    href: "/teacher/login",
  },
  {
    name: "Student Login",
    href: "/student/login",
  },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const toggleDropdown = (name: string) => {
    setOpenDropdown((current) =>
      current === name ? null : name
    );
  };

  const closeMenu = () => {
    setMenuOpen(false);
    setOpenDropdown(null);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="avm-container">

        {/* ================= MAIN NAVBAR ================= */}

        <div className="flex min-h-20 items-center justify-between gap-4">

          {/* ================= LOGO ================= */}

          <Link
            href="/"
            onClick={closeMenu}
            className="flex shrink-0 items-center gap-3"
          >
            <div className="grid h-12 w-12 place-items-center rounded-full bg-[var(--avm-navy)] text-lg font-black text-white">
              AVM
            </div>

            <div>
              <div className="font-black leading-none tracking-tight text-[var(--avm-navy)]">
                AVM PUBLIC SCHOOL
              </div>

              <div className="mt-1 text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">
                Katihar
              </div>
            </div>
          </Link>

          {/* ================= DESKTOP NAVIGATION ================= */}

          <nav className="hidden items-center gap-2 xl:flex">

            {/* HOME */}

            <Link
              href="/"
              className="whitespace-nowrap rounded-lg px-2 py-2 text-sm font-bold text-[var(--avm-navy)] transition-colors hover:text-[var(--avm-gold)]"
            >
              Home
            </Link>

            {/* MAIN NAV ITEMS */}

            {navItems.map((item) => {

              /*
               * IMPORTANT:
               * Agar dropdown nahi hai,
               * to direct clickable Link hoga.
               *
               * Fee Payment yahi case hai.
               */

              if (!item.dropdown) {
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="whitespace-nowrap rounded-lg px-2 py-2 text-sm font-bold text-[var(--avm-navy)] transition-colors hover:text-[var(--avm-gold)]"
                  >
                    {item.name}
                  </Link>
                );
              }

              const isOpen = openDropdown === item.name;

              return (
                <div
                  key={item.name}
                  className="relative"
                >

                  {/* DROPDOWN BUTTON */}

                  <button
                    type="button"
                    onClick={() => toggleDropdown(item.name)}
                    aria-expanded={isOpen}
                    className={`flex items-center gap-1 whitespace-nowrap rounded-lg px-2 py-2 text-sm font-bold transition-colors ${
                      isOpen
                        ? "text-[var(--avm-gold)]"
                        : "text-[var(--avm-navy)] hover:text-[var(--avm-gold)]"
                    }`}
                  >
                    {item.name}

                    <span
                      className={`text-[9px] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    >
                      ▼
                    </span>
                  </button>

                  {/* DROPDOWN */}

                  {isOpen && (
                    <div className="absolute left-1/2 top-full mt-2 w-64 -translate-x-1/2 rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_20px_50px_rgba(15,35,65,0.14)]">

                      {/* OVERVIEW */}

                      <Link
                        href={item.href}
                        onClick={closeMenu}
                        className="mb-1 block rounded-xl px-4 py-3 text-sm font-black text-[var(--avm-navy)] transition hover:bg-[var(--avm-cream)] hover:text-[var(--avm-gold)]"
                      >
                        {item.name} Overview
                      </Link>

                      <div className="my-1 border-t border-slate-100" />

                      {/* SUB ITEMS */}

                      {item.dropdown.map((subItem) => (
                        <Link
                          key={subItem.href}
                          href={subItem.href}
                          onClick={closeMenu}
                          className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-[var(--avm-cream)] hover:text-[var(--avm-navy)]"
                        >
                          {subItem.name}
                        </Link>
                      ))}

                    </div>
                  )}

                </div>
              );
            })}

            {/* ================= LOGIN ================= */}

            <div className="relative">

              <button
                type="button"
                onClick={() => toggleDropdown("Login")}
                aria-expanded={openDropdown === "Login"}
                className={`flex items-center gap-1 whitespace-nowrap rounded-lg px-2 py-2 text-sm font-bold transition-colors ${
                  openDropdown === "Login"
                    ? "text-[var(--avm-gold)]"
                    : "text-[var(--avm-navy)] hover:text-[var(--avm-gold)]"
                }`}
              >
                Login

                <span
                  className={`text-[9px] transition-transform duration-200 ${
                    openDropdown === "Login"
                      ? "rotate-180"
                      : ""
                  }`}
                >
                  ▼
                </span>
              </button>

              {openDropdown === "Login" && (
                <div className="absolute right-0 top-full mt-2 w-72 rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_20px_50px_rgba(15,35,65,0.14)]">

                  {loginItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMenu}
                      className="group block rounded-xl px-4 py-3.5 transition hover:bg-[var(--avm-cream)]"
                    >

                      <div className="flex items-center justify-between">

                        <div className="font-black text-[var(--avm-navy)] group-hover:text-[var(--avm-gold)]">
                          {item.name}
                        </div>

                        <span className="text-sm text-slate-300 transition-transform group-hover:translate-x-1 group-hover:text-[var(--avm-gold)]">
                          →
                        </span>

                      </div>

                      <div className="mt-1 text-xs leading-5 text-slate-500">

                        {item.name === "Parent Login" &&
                          "Fees, results, attendance and school notices"}

                        {item.name === "Teacher Login" &&
                          "Attendance, results, classes and student records"}

                        {item.name === "Student Login" &&
                          "Results, attendance, notices and academic information"}

                      </div>

                    </Link>
                  ))}

                </div>
              )}

            </div>

            {/* ================= APPLY NOW ================= */}

            <Link
              href="/admissions/apply"
              className="avm-button avm-button-primary whitespace-nowrap"
            >
              Apply Now
            </Link>

          </nav>

          {/* ================= MOBILE MENU BUTTON ================= */}

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => {
              setMenuOpen((open) => !open);
              setOpenDropdown(null);
            }}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-slate-200 text-[var(--avm-navy)] transition hover:bg-slate-50 xl:hidden"
          >
            <span className="text-xl">
              {menuOpen ? "✕" : "☰"}
            </span>
          </button>

        </div>

        {/* ================= MOBILE NAVIGATION ================= */}

        {menuOpen && (
          <div className="border-t border-slate-200 py-4 xl:hidden">

            <nav className="flex max-h-[calc(100vh-80px)] flex-col overflow-y-auto">

              {/* HOME */}

              <Link
                href="/"
                onClick={closeMenu}
                className="rounded-xl px-4 py-3.5 text-sm font-bold text-[var(--avm-navy)] transition hover:bg-slate-50"
              >
                Home
              </Link>

              {/* NAV ITEMS */}

              {navItems.map((item) => {

                /*
                 * DIRECT LINK
                 * Fee Payment yahan direct clickable hai.
                 */

                if (!item.dropdown) {
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={closeMenu}
                      className="rounded-xl px-4 py-3.5 text-sm font-bold text-[var(--avm-navy)] transition hover:bg-slate-50"
                    >
                      {item.name}
                    </Link>
                  );
                }

                const isOpen = openDropdown === item.name;

                return (
                  <div
                    key={item.name}
                    className="border-b border-slate-100"
                  >

                    {/* MOBILE DROPDOWN BUTTON */}

                    <button
                      type="button"
                      onClick={() => toggleDropdown(item.name)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left text-sm font-bold text-[var(--avm-navy)] transition hover:bg-slate-50"
                    >

                      <span>
                        {item.name}
                      </span>

                      <span
                        className={`text-xs transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      >
                        ▼
                      </span>

                    </button>

                    {/* MOBILE DROPDOWN */}

                    {isOpen && (
                      <div className="mb-2 ml-3 mr-2 rounded-2xl bg-[var(--avm-cream)] p-2">

                        {/* OVERVIEW */}

                        <Link
                          href={item.href}
                          onClick={closeMenu}
                          className="block rounded-xl px-4 py-3 text-sm font-black text-[var(--avm-navy)] transition hover:bg-white"
                        >
                          {item.name} Overview
                        </Link>

                        {/* SUB ITEMS */}

                        {item.dropdown.map((subItem) => (
                          <Link
                            key={subItem.href}
                            href={subItem.href}
                            onClick={closeMenu}
                            className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-white hover:text-[var(--avm-navy)]"
                          >
                            {subItem.name}
                          </Link>
                        ))}

                      </div>
                    )}

                  </div>
                );
              })}

              {/* ================= MOBILE LOGIN ================= */}

              <div className="border-b border-slate-100">

                <button
                  type="button"
                  onClick={() => toggleDropdown("Login")}
                  aria-expanded={openDropdown === "Login"}
                  className="flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left text-sm font-bold text-[var(--avm-navy)] transition hover:bg-slate-50"
                >

                  <span>
                    Login
                  </span>

                  <span
                    className={`text-xs transition-transform duration-200 ${
                      openDropdown === "Login"
                        ? "rotate-180"
                        : ""
                    }`}
                  >
                    ▼
                  </span>

                </button>

                {openDropdown === "Login" && (
                  <div className="mb-2 ml-3 mr-2 rounded-2xl bg-[var(--avm-cream)] p-2">

                    {loginItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={closeMenu}
                        className="block rounded-xl px-4 py-3 transition hover:bg-white"
                      >

                        <div className="flex items-center justify-between">

                          <div className="font-black text-[var(--avm-navy)]">
                            {item.name}
                          </div>

                          <span className="text-sm text-slate-400">
                            →
                          </span>

                        </div>

                        <div className="mt-1 text-xs leading-5 text-slate-500">

                          {item.name === "Parent Login" &&
                            "Fees, results, attendance and notices"}

                          {item.name === "Teacher Login" &&
                            "Attendance, results and student records"}

                          {item.name === "Student Login" &&
                            "Results, attendance and academic information"}

                        </div>

                      </Link>
                    ))}

                  </div>
                )}

              </div>

              {/* ================= MOBILE APPLY NOW ================= */}

              <Link
                href="/admissions/apply"
                onClick={closeMenu}
                className="avm-button avm-button-primary mt-3 justify-center"
              >
                Apply Now
              </Link>

            </nav>

          </div>
        )}

      </div>
    </header>
  );
}