import React from "react";
import Hero from "@/components/Hero";
import DailyReelStrip from "@/components/DailyReelStrip";
import About from "./about/page";
import Skills from "./skills/page";
import Projects from "./projects/page";
import MilesWithAvikSection from "@/components/MilesWithAvikSection";
import SocialFeedSection from "@/components/SocialFeedSection";
import Services from "./services/page";
import ResumePage from "./resume/page";
import ContactForm from "./contact/page";

export default function Page() {
  return (
    <>
      <Hero />
      <DailyReelStrip />
      <About />
      <Skills />
      <Projects />
      <MilesWithAvikSection />
      <SocialFeedSection />
      <Services />
      <ResumePage />
      <ContactForm />
    </>
  );
}
