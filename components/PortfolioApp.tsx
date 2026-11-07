'use client';

import React, { useState, useSyncExternalStore } from 'react';
import {
  themeStore,
  langStore,
  setThemePreference,
  setLangPreference,
} from '@/lib/utils/preferences';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { ProofBar } from '@/components/ProofBar';
import { Projects } from '@/components/Projects';
import { Experience } from '@/components/Experience';
import { SkillsCertifications } from '@/components/SkillsCertifications';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { ResumeModal } from '@/components/ResumeModal';

export default function PortfolioApp() {
  const theme = useSyncExternalStore(
    themeStore.subscribe,
    themeStore.getSnapshot,
    themeStore.getServerSnapshot,
  );
  const lang = useSyncExternalStore(
    langStore.subscribe,
    langStore.getSnapshot,
    langStore.getServerSnapshot,
  );
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 transition-colors duration-300 flex flex-col font-sans selection:bg-neutral-800 selection:text-white dark:selection:bg-neutral-200 dark:selection:text-neutral-900">
      {/* Navigation */}
      <Navbar
        theme={theme}
        setTheme={setThemePreference}
        lang={lang}
        setLang={setLangPreference}
        onOpenResume={() => setIsResumeModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero lang={lang} onOpenResume={() => setIsResumeModalOpen(true)} />

        {/* Social Proof & Recognition Strip */}
        <ProofBar lang={lang} />

        {/* Interactive Case Studies & Projects */}
        <Projects lang={lang} />

        {/* Experience & Education */}
        <Experience lang={lang} />

        {/* Certifications & Skills */}
        <SkillsCertifications lang={lang} />

        {/* Contact & Social Links */}
        <Contact lang={lang} />
      </main>

      {/* Footer */}
      <Footer onOpenResume={() => setIsResumeModalOpen(true)} />

      {/* Resume / CV Modal */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
        lang={lang}
      />
    </div>
  );
}
