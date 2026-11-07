'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Linkedin,
  MessageSquare,
  FileText,
  MapPin,
  CheckCircle2,
  Copy,
  Check,
  ChevronDown,
} from 'lucide-react';
import { Language } from '@/lib/types/portfolio';
import { PERSONAL_INFO, AVATAR_IMAGE } from '@/lib/data/portfolioData';

interface HeroProps {
  lang: Language;
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, onOpenResume }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="about" className="pt-24 pb-12 sm:pt-32 sm:pb-16 scroll-mt-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Framer Template Container Box */}
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200/90 dark:border-neutral-800 rounded-3xl p-6 sm:p-10 md:p-12 shadow-xs transition-colors">
          {/* Top Profile Card Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pb-8 border-b border-neutral-100 dark:border-neutral-800/80">
            <div className="flex items-center gap-4">
              <div className="relative shrink-0">
                <Image
                  src={AVATAR_IMAGE}
                  alt={PERSONAL_INFO.name}
                  width={80}
                  height={80}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover object-top border-2 border-neutral-100 dark:border-neutral-700 shadow-xs"
                />
                <span
                  title={PERSONAL_INFO.status[lang]}
                  className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white dark:border-neutral-900"
                />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                    {PERSONAL_INFO.name}
                  </h2>
                  {/*<span title="Verified Candidate" className="inline-flex items-center">
                    <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0" />
                  </span>*/}
                </div>
                <p className="text-xs sm:text-sm font-medium text-neutral-500 dark:text-neutral-400 mt-0.5">
                  {PERSONAL_INFO.tagline[lang]}
                </p>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-400 dark:text-neutral-500 mt-1.5">
                  <span className="flex items-center gap-1 shrink-0">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Jakarta Pusat, Indonesia</span>
                  </span>
                  {/*<span aria-hidden="true" className="hidden sm:inline">·</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                    {PERSONAL_INFO.status[lang]}
                  </span>*/}
                </div>
              </div>
            </div>

            {/* Quick Actions (Email & LinkedIn direct buttons) */}
            <div className="flex items-center gap-2 self-start sm:self-center">
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors"
                title="Kunjungi LinkedIn Bimo Aryo Tedjo"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>

              <button
                onClick={handleCopyEmail}
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                title="Salin Alamat Email"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400">Tersalin!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-neutral-400" />
                    <span>{PERSONAL_INFO.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Main Hero Headline & Pitch */}
          <div className="pt-8 sm:pt-10 space-y-6">
            <h1 className="text-2xl sm:text-2xl md:text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-50 leading-[1.15] text-balance">
              {PERSONAL_INFO.heroHeadline[lang]}
            </h1>

            <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal max-w-3xl">
              {PERSONAL_INFO.heroSubheadline[lang]}
            </p>

            {/* Key Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-neutral-900 dark:bg-neutral-100 dark:text-neutral-950 rounded-2xl hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors shadow-xs"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{lang === 'id' ? 'Hubungi Saya' : 'Get in Touch'}</span>
              </a>

              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-neutral-800 dark:text-neutral-200 bg-neutral-100 dark:bg-neutral-800 rounded-2xl hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors"
              >
                <span>{lang === 'id' ? 'Lihat Proyek' : 'View Work'}</span>
                <ChevronDown className="w-4 h-4 text-neutral-500" />
              </a>

              <button
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-neutral-700 dark:text-neutral-300 border border-neutral-300 dark:border-neutral-700 rounded-2xl hover:bg-neutral-50 dark:hover:bg-neutral-800/80 transition-colors"
              >
                <FileText className="w-4 h-4 text-neutral-500 dark:text-neutral-400" />
                <span>{lang === 'id' ? 'Pratinjau CV Resmi' : 'Preview Official CV'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
