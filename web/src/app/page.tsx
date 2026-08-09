"use client";

import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { PainPoints } from "@/components/PainPoints";
import { About } from "@/components/About";
import { CaseStudy } from "@/components/CaseStudy";
import { Pricing } from "@/components/Pricing";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { useI18n } from "@/i18n/context";
import { useEffect } from "react";

export default function HomePage() {
  const { t, locale } = useI18n();

  useEffect(() => {
    document.title = t.meta.title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t.meta.description);
  }, [t, locale]);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <PainPoints />
        <About />
        {/* Future: mount <Agents /> when catalog.AGENTS has more live items. Content: catalog.CONTENT_SECTIONS. */}
        <CaseStudy />
        <Pricing />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
