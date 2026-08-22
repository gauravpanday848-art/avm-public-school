"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const slides = [
  {
    image: "/images/images/hero/school-front.jpg",
    alt: "Front view of the AVM Public School campus in Katihar",
    eyebrow: "AVM PUBLIC SCHOOL • KATIHAR",
    title: "Shaping minds. Building futures.",
    description:
      "AVM Public School, Katihar is committed to creating a strong and supportive learning environment where students can develop academically, socially and personally. Our approach focuses on building curiosity, confidence, discipline, character and a genuine love for learning.",
  },
  {
    image: "/images/images/hero/students.jpg",
    alt: "Students of AVM Public School learning together",
    eyebrow: "STUDENT LIFE • LEARNING • GROWTH",
    title: "Learn together. Grow together.",
    description:
      "Every student deserves an environment where they feel encouraged to ask questions, explore new ideas and develop confidence. We aim to provide meaningful learning experiences that help students build strong foundations while discovering their individual interests and abilities.",
  },
  {
    image: "/images/images/hero/activities.jpg",
    alt: "AVM Public School students taking part in a learning activity",
    eyebrow: "PRACTICAL LEARNING • DISCOVERY • EXCELLENCE",
    title: "Discover. Explore. Excel.",
    description:
      "Learning goes beyond textbooks and classrooms. Through practical activities, experiments, collaboration and creative experiences, students get opportunities to understand concepts in a meaningful way and develop the skills required for their future.",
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

      {/* =====================================================
          HD IMAGE SLIDER
      ====================================================== */}

      <div className="relative w-full overflow-hidden bg-slate-100">

        <div className="relative aspect-[16/7] min-h-[360px] w-full sm:min-h-[450px] lg:min-h-[560px]">

          {slides.map((item, index) => (
            <Image
              key={item.image}
              src={item.image}
              alt={item.alt}
              fill
              priority={index === 0}
              sizes="100vw"
              quality={100}
              className={`object-cover object-center transition-opacity duration-1000 ${
                index === currentSlide
                  ? "opacity-100"
                  : "opacity-0"
              }`}
            />
          ))}

        </div>

        {/* SLIDER DOTS */}

        <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3">

          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "h-3 w-10 bg-[var(--avm-gold)]"
                  : "h-3 w-3 bg-white/80"
              }`}
            />

          ))}

        </div>

      </div>

      {/* =====================================================
          TEXT CONTENT BELOW IMAGE
      ====================================================== */}

      <div className="bg-[var(--avm-cream)]">

        <div className="avm-container py-16 sm:py-20 lg:py-24">

          {/* EYEBROW */}

          <div className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--avm-gold)]">
            {slide.eyebrow}
          </div>

          {/* TITLE */}

          <h1 className="mt-5 max-w-4xl text-4xl font-black leading-[1.02] tracking-[-0.04em] text-[var(--avm-navy)] sm:text-5xl lg:text-6xl">
            {slide.title}
          </h1>

          {/* DETAILED DESCRIPTION */}

          <div className="mt-7 grid gap-10 lg:grid-cols-[1fr_0.35fr]">

            <div>
              <p className="max-w-4xl text-base leading-8 text-slate-600 sm:text-lg">
                {slide.description}
              </p>

              <p className="mt-5 max-w-4xl text-base leading-8 text-slate-600">
                At AVM Public School, we believe education should help
                students become confident learners, responsible individuals
                and capable members of society. Our school experience is
                designed to balance academic learning with communication,
                collaboration, creativity, discipline and practical
                experiences.
              </p>
            </div>

            {/* QUICK INFORMATION */}

            <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">

              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="text-2xl font-black text-[var(--avm-navy)]">
                  01
                </div>

                <div className="mt-2 text-sm font-bold text-slate-700">
                  Academic Focus
                </div>

                <div className="mt-1 text-xs leading-5 text-slate-500">
                  Strong foundations and meaningful learning.
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="text-2xl font-black text-[var(--avm-navy)]">
                  02
                </div>

                <div className="mt-2 text-sm font-bold text-slate-700">
                  Holistic Growth
                </div>

                <div className="mt-1 text-xs leading-5 text-slate-500">
                  Confidence, character and practical skills.
                </div>
              </div>

            </div>

          </div>

          {/* BUTTONS */}

          <div className="mt-10 flex flex-wrap gap-3">

            <Link
              href="#admissions"
              className="avm-button avm-button-primary"
            >
              Apply Now
            </Link>

            <Link
              href="#about"
              className="avm-button avm-button-secondary border border-slate-300 bg-white"
            >
              Explore AVM
            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}
