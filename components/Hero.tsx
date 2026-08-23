"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const slides = [
  {
    image: "/images/images/hero/school-front.jpg",
    alt: "Front view of AVM Public School campus in Katihar",
  },
  {
    image: "/images/images/hero/students.jpg",
    alt: "Students of AVM Public School",
  },
  {
    image: "/images/images/hero/activities.jpg",
    alt: "Students taking part in school activities",
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((current) => (current + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const slide = slides[currentSlide];

  return (
    <section className="bg-white">

      {/* HERO IMAGE */}
      <div className="relative w-full overflow-hidden bg-slate-100">

        <div className="relative aspect-[16/7] min-h-[330px] w-full sm:min-h-[430px] lg:min-h-[560px]">

          {slides.map((item, index) => (
            <Image
              key={item.image}
              src={item.image}
              alt={item.alt}
              fill
              priority={index === 0}
              sizes="100vw"
              quality={75}
              className={`object-cover object-center transition-opacity duration-1000 ${
                index === currentSlide
                  ? "opacity-100"
                  : "opacity-0"
              }`}
            />
          ))}

          {/* DARK OVERLAY */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

          {/* ADMISSION MESSAGE ON IMAGE */}
          <div className="absolute inset-x-0 bottom-0">

            <div className="mx-auto max-w-7xl px-5 pb-12 sm:px-8 sm:pb-14 lg:pb-16">

              <div className="max-w-3xl">

                <div className="inline-flex rounded-full bg-[var(--avm-gold)] px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--avm-navy)] sm:text-xs">
                  Admissions Open 2026-27
                </div>

                <h1 className="mt-4 text-4xl font-black leading-[0.98] tracking-[-0.045em] text-white sm:text-5xl lg:text-7xl">
                  Give your child
                  <br />
                  a strong start.
                </h1>

                <p className="mt-4 max-w-xl text-sm leading-6 text-white/80 sm:text-base">
                  Admissions are now open at AVM Public School, Katihar.
                  Apply online and begin your child&apos;s admission journey.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">

                  <Link
                    href="/admissions/apply"
                    className="inline-flex rounded-full bg-[var(--avm-gold)] px-6 py-3 text-sm font-black text-[var(--avm-navy)] transition hover:brightness-105"
                  >
                    Apply for Admission →
                  </Link>

                  <Link
                    href="/about"
                    className="inline-flex rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-black text-white backdrop-blur transition hover:bg-white hover:text-[var(--avm-navy)]"
                  >
                    Explore AVM
                  </Link>

                </div>

              </div>

            </div>

          </div>

          {/* SLIDER DOTS */}
          <div className="absolute bottom-5 right-5 z-20 flex items-center gap-2 sm:right-8">

            {slides.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? "h-2.5 w-8 bg-[var(--avm-gold)]"
                    : "h-2.5 w-2.5 bg-white/70"
                }`}
              />
            ))}

          </div>

        </div>

      </div>

      {/* SMALL SCHOOL INTRO STRIP */}
      <div className="border-b border-slate-200 bg-[var(--avm-cream)]">

        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-5 sm:px-8 md:flex-row md:items-center md:justify-between">

          <div>
            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--avm-gold)]">
              AVM Public School • Katihar
            </div>

            <p className="mt-1 text-sm font-bold text-[var(--avm-navy)] sm:text-base">
              A supportive environment for learning, confidence and growth.
            </p>
          </div>

          <Link
            href="/about"
            className="text-sm font-black text-[var(--avm-navy)]"
          >
            Know About AVM →
          </Link>

        </div>

      </div>

    </section>
  );
}