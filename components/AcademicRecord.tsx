"use client";

import { useState } from "react";

const academicData = [
  {
    year: "2024",
    totalStudents: 180,
    passedStudents: 171,
    passRate: 95.0,
    highestScore: 96.4,
    averageScore: 72.8,
  },
  {
    year: "2025",
    totalStudents: 195,
    passedStudents: 188,
    passRate: 96.4,
    highestScore: 97.2,
    averageScore: 75.6,
  },
];

export default function AcademicRecord() {
  const [selectedYear, setSelectedYear] = useState("2025");

  const selectedData =
    academicData.find((item) => item.year === selectedYear) ??
    academicData[1];

  const previousData =
    selectedYear === "2025" ? academicData[0] : academicData[1];

  const passRateChange = (
    selectedData.passRate - previousData.passRate
  ).toFixed(1);

  return (
    <section className="overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      <div className="avm-container min-w-0">

        {/* HEADER */}
        <div className="grid min-w-0 gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">

          <div className="min-w-0 max-w-4xl">

            <div className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.22em] text-[var(--avm-gold)] sm:text-sm">
              <span className="h-[2px] w-8 bg-[var(--avm-gold)] sm:w-10" />
              The AVM Academic Record
            </div>

            <h2 className="mt-5 max-w-4xl text-4xl font-black leading-[0.96] tracking-[-0.045em] text-[var(--avm-navy)] sm:text-5xl md:text-6xl lg:text-7xl">
              A record of
              <br />
              <span>academic progress.</span>
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--avm-muted)] sm:mt-6 sm:text-lg sm:leading-8">
              Explore how our students have performed across academic
              years through pass rates, highest scores and overall
              performance.
            </p>

          </div>

          {/* YEAR SELECTOR */}
          <div className="flex w-fit max-w-full rounded-full border border-[var(--avm-border)] bg-[var(--avm-cream)] p-1">

            {academicData.map((item) => {
              const active = selectedYear === item.year;

              return (
                <button
                  key={item.year}
                  type="button"
                  onClick={() => setSelectedYear(item.year)}
                  className={`rounded-full px-5 py-2.5 text-sm font-bold transition-all sm:px-6 sm:py-3 ${
                    active
                      ? "bg-[var(--avm-navy)] text-white shadow-sm"
                      : "text-[var(--avm-navy)] hover:bg-white"
                  }`}
                >
                  {item.year}
                </button>
              );
            })}

          </div>

        </div>

        {/* MAIN PERFORMANCE AREA */}
        <div className="mt-10 grid min-w-0 overflow-hidden rounded-[24px] border border-[var(--avm-border)] bg-[var(--avm-cream)] sm:mt-12 sm:rounded-[32px] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">

          {/* PASS RATE */}
          <div className="min-w-0 bg-[var(--avm-navy)] p-7 text-white sm:p-10 lg:p-12">

            <div className="text-xs font-black uppercase tracking-[0.18em] text-[var(--avm-gold)] sm:text-sm">
              {selectedData.year} Result
            </div>

            <div className="mt-6 break-words text-6xl font-black tracking-[-0.06em] sm:mt-8 sm:text-7xl lg:text-8xl">
              {selectedData.passRate}%
            </div>

            <div className="mt-3 text-base font-bold sm:text-lg">
              Overall Pass Rate
            </div>

            <p className="mt-3 max-w-sm text-sm leading-6 text-white/65 sm:mt-4 sm:leading-7">
              Students successfully completing the academic year.
            </p>

            {/* TREND */}
            <div className="mt-8 border-t border-white/15 pt-6 sm:mt-12">

              <div className="flex items-center gap-3">

                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--avm-gold)] text-sm font-black text-[var(--avm-navy)]">
                  ↗
                </div>

                <div>
                  <div className="font-bold">
                    {passRateChange}%
                  </div>

                  <div className="text-xs text-white/60">
                    Change from previous year
                  </div>
                </div>

              </div>

            </div>

          </div>

          {/* DETAILS */}
          <div className="min-w-0 p-5 sm:p-8 lg:p-12">

            <div className="grid min-w-0 gap-4 sm:grid-cols-2">

              {/* STUDENTS */}
              <div className="min-w-0 rounded-[20px] border border-[var(--avm-border)] bg-white p-5 sm:rounded-[24px] sm:p-6">
                <div className="text-sm font-bold text-[var(--avm-muted)]">
                  Students Appeared
                </div>

                <div className="mt-3 text-3xl font-black text-[var(--avm-navy)] sm:mt-4 sm:text-4xl">
                  {selectedData.totalStudents}
                </div>

                <div className="mt-2 text-sm text-[var(--avm-muted)]">
                  Total students
                </div>
              </div>

              {/* PASSED */}
              <div className="min-w-0 rounded-[20px] border border-[var(--avm-border)] bg-white p-5 sm:rounded-[24px] sm:p-6">
                <div className="text-sm font-bold text-[var(--avm-muted)]">
                  Students Passed
                </div>

                <div className="mt-3 text-3xl font-black text-[var(--avm-navy)] sm:mt-4 sm:text-4xl">
                  {selectedData.passedStudents}
                </div>

                <div className="mt-2 text-sm text-[var(--avm-muted)]">
                  Successfully passed
                </div>
              </div>

              {/* HIGHEST */}
              <div className="min-w-0 rounded-[20px] border border-[var(--avm-border)] bg-white p-5 sm:rounded-[24px] sm:p-6">
                <div className="text-sm font-bold text-[var(--avm-muted)]">
                  Highest Score
                </div>

                <div className="mt-3 text-3xl font-black text-[var(--avm-navy)] sm:mt-4 sm:text-4xl">
                  {selectedData.highestScore}%
                </div>

                <div className="mt-2 text-sm text-[var(--avm-muted)]">
                  Highest recorded score
                </div>
              </div>

              {/* AVERAGE */}
              <div className="min-w-0 rounded-[20px] border border-[var(--avm-border)] bg-white p-5 sm:rounded-[24px] sm:p-6">
                <div className="text-sm font-bold text-[var(--avm-muted)]">
                  Average Performance
                </div>

                <div className="mt-3 text-3xl font-black text-[var(--avm-navy)] sm:mt-4 sm:text-4xl">
                  {selectedData.averageScore}%
                </div>

                <div className="mt-2 text-sm text-[var(--avm-muted)]">
                  Overall average
                </div>
              </div>

            </div>

            {/* PERFORMANCE COMPARISON */}
            <div className="mt-5 min-w-0 rounded-[20px] border border-[var(--avm-border)] bg-white p-5 sm:mt-8 sm:rounded-[24px] sm:p-6">

              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

                <div>
                  <div className="font-black text-[var(--avm-navy)]">
                    Performance Trend
                  </div>

                  <div className="mt-1 text-sm text-[var(--avm-muted)]">
                    Pass rate across academic years
                  </div>
                </div>

                <div className="w-fit rounded-full bg-[var(--avm-cream)] px-3 py-1 text-xs font-black text-[var(--avm-gold)]">
                  {selectedData.year}
                </div>

              </div>

              {/* 2024 */}
              <div className="mt-6">

                <div className="mb-2 flex justify-between text-sm font-bold text-[var(--avm-navy)]">
                  <span>2024</span>
                  <span>95.0%</span>
                </div>

                <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-[var(--avm-gold)]"
                    style={{ width: "95%" }}
                  />
                </div>

              </div>

              {/* 2025 */}
              <div className="mt-5">

                <div className="mb-2 flex justify-between text-sm font-bold text-[var(--avm-navy)]">
                  <span>2025</span>
                  <span>96.4%</span>
                </div>

                <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-[var(--avm-navy)]"
                    style={{ width: "96.4%" }}
                  />
                </div>

              </div>

            </div>

          </div>

        </div>

        {/* CTA */}
        <div className="mt-8 flex flex-col gap-5 sm:mt-10 sm:flex-row sm:items-center sm:justify-between">

          <p className="max-w-xl text-sm leading-6 text-[var(--avm-muted)] sm:leading-7">
            Explore detailed class-wise and examination-wise results
            through the complete academic results portal.
          </p>

          <a
            href="/results"
            className="avm-button avm-button-primary w-full text-center sm:w-auto"
          >
            View Complete Results →
          </a>

        </div>

      </div>
    </section>
  );
}