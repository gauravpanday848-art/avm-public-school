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

export default function Home() {
  return (
    <>
      <a href="#main-content" className="avm-skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">

        {/* 01. HERO */}
        <Hero />

        {/* 02. NOTICE BOARD */}
        <NoticeBoard />

        {/* 03. SCHOOL INTRO */}
        <SchoolIntro />

        {/* 04. ACADEMIC PERFORMANCE */}
        <AcademicRecord />

        {/* 05. SCHOOL ACHIEVEMENTS */}
        <SchoolAchievements />

        {/* 06. FACILITIES */}
        <Facilities />

        {/* 07. STUDENT LIFE & ACTIVITIES */}
        <StudentLife />

        {/* 08. WHY CHOOSE AVM */}
        <WhyChooseAVM />

      </main>

      <Footer />
    </>
  );
}