"use client";

import { useState } from "react";
import Link from "next/link";

const notices = [
  {
    id: 1,
    type: "ADMISSION",
    date: "22 Aug 2026",
    title: "Admissions Open for 2026–27",
    description:
      "Online admission applications are now open for eligible classes.",
    important: true,
  },
  {
    id: 2,
    type: "NOTICE",
    date: "21 Aug 2026",
    title: "School Timing Update",
    description:
      "Parents and students are requested to check the latest school timing notice.",
    important: false,
  },
  {
    id: 3,
    type: "EXAM",
    date: "20 Aug 2026",
    title: "Monthly Assessment Schedule",
    description:
      "The monthly assessment schedule and related instructions are available.",
    important: false,
  },
  {
    id: 4,
    type: "EVENT",
    date: "18 Aug 2026",
    title: "Upcoming School Activity",
    description:
      "Details about the upcoming student activity will be announced shortly.",
    important: false,
  },
];

export default function NoticeBoard() {
  const [activeNotice, setActiveNotice] = useState(notices[0]);

  return (
    <section className="bg-[var(--avm-cream)] py-14 sm:py-16">
      <div className="avm-container">

        {/* TOP HEADER */}

        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">

          <div>
            <div className="flex items-center gap-3">
              <span className="relative flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-50" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-red-500" />
              </span>

              <span className="text-sm font-bold uppercase tracking-[0.2em] text-red-600">
                Notice Board
              </span>
            </div>

            <h2 className="mt-3 text-3xl font-black tracking-[-0.035em] text-[var(--avm-navy)] sm:text-4xl">
              Latest from AVM
            </h2>

            <p className="mt-2 text-sm leading-7 text-[var(--avm-muted)] sm:text-base">
              Important announcements, school updates and upcoming events.
            </p>
          </div>

          <Link
            href="/notices"
            className="font-bold text-[var(--avm-navy)] transition hover:text-[var(--avm-gold)]"
          >
            View all notices →
          </Link>

        </div>

        {/* NOTICE PANEL */}

        <div className="mt-8 grid overflow-hidden rounded-[28px] border border-[var(--avm-border)] bg-white shadow-sm lg:grid-cols-[0.7fr_1.3fr]">

          {/* NOTICE LIST */}

          <div className="border-b border-[var(--avm-border)] lg:border-b-0 lg:border-r">

            {notices.map((notice) => {
              const active = activeNotice.id === notice.id;

              return (
                <button
                  key={notice.id}
                  type="button"
                  onClick={() => setActiveNotice(notice)}
                  className={`w-full border-b border-[var(--avm-border)] p-5 text-left transition last:border-b-0 ${
                    active
                      ? "bg-[var(--avm-navy)] text-white"
                      : "bg-white hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">

                    <span
                      className={`text-[10px] font-black uppercase tracking-[0.16em] ${
                        active
                          ? "text-[var(--avm-gold)]"
                          : "text-[var(--avm-gold)]"
                      }`}
                    >
                      {notice.type}
                    </span>

                    <span
                      className={`text-xs ${
                        active
                          ? "text-white/60"
                          : "text-[var(--avm-muted)]"
                      }`}
                    >
                      {notice.date}
                    </span>

                  </div>

                  <div
                    className={`mt-3 font-bold ${
                      active
                        ? "text-white"
                        : "text-[var(--avm-navy)]"
                    }`}
                  >
                    {notice.title}
                  </div>

                </button>
              );
            })}

          </div>

          {/* ACTIVE NOTICE */}

          <div className="relative flex min-h-[300px] flex-col justify-between p-7 sm:p-10 lg:p-12">

            <div>

              <div className="flex flex-wrap items-center gap-3">

                <span className="rounded-full bg-[var(--avm-cream)] px-3 py-1.5 text-xs font-black uppercase tracking-[0.12em] text-[var(--avm-gold)]">
                  {activeNotice.type}
                </span>

                {activeNotice.important && (
                  <span className="rounded-full bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600">
                    Important
                  </span>
                )}

              </div>

              <h3 className="mt-6 max-w-2xl text-3xl font-black leading-tight tracking-[-0.035em] text-[var(--avm-navy)] sm:text-4xl">
                {activeNotice.title}
              </h3>

              <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--avm-muted)]">
                {activeNotice.description}
              </p>

            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--avm-border)] pt-6">

              <div className="text-sm text-[var(--avm-muted)]">
                Published {activeNotice.date}
              </div>

              <Link
                href={`/notices/${activeNotice.id}`}
                className="avm-button avm-button-primary"
              >
                Read Notice →
              </Link>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}