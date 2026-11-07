'use client';

import React, { useState } from 'react';
import { CheckCircle, ShieldCheck } from 'lucide-react';
import { Language } from '@/lib/types/portfolio';
import { CERTIFICATIONS_DATA, SKILL_CATEGORIES } from '@/lib/data/portfolioData';

interface SkillsCertificationsProps {
  lang: Language;
}

export const SkillsCertifications: React.FC<SkillsCertificationsProps> = ({ lang }) => {
  const [selectedSkillCategory, setSelectedSkillCategory] = useState<number>(0);

  return (
    <section id="skills" className="py-14 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Section Heading */}
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider mb-1">
            <span>{lang === 'id' ? 'Kompetensi Teruji' : 'Core Capabilities'}</span>
            <span aria-hidden="true">·</span>
            <span>{lang === 'id' ? 'Sertifikasi Nasional & Keahlian' : 'Certifications & Skills'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-100">
            {lang === 'id' ? 'Sertifikasi Profesi & Keahlian Utama' : 'Professional Certifications & Competencies'}
          </h2>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CERTIFICATIONS_DATA.map((cert) => (
            <div
              key={cert.id}
              className="bg-white dark:bg-neutral-900 border border-neutral-200/90 dark:border-neutral-800 rounded-3xl p-6 flex flex-col justify-between shadow-xs hover:border-neutral-300 dark:hover:border-neutral-700 transition-all"
            >
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-2xl bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-neutral-900 dark:text-neutral-100">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>

                <div>
                  <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100 leading-snug">
                    {cert.name}
                  </h3>
                  <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 mt-1">
                    {cert.issuer}
                  </p>
                </div>

                <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed pt-1">
                  {cert.description[lang]}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  {cert.status[lang]}
                </span>
                <span className="text-[11px] text-neutral-400 uppercase tracking-wider font-semibold">
                  {cert.category}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Skills Categorized Matrix */}
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200/90 dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-neutral-100 dark:border-neutral-800">
            <div>
              <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                {lang === 'id' ? 'Keahlian Fungsional & Perangkat Kerja' : 'Functional Skills & Toolsets'}
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                {lang === 'id'
                  ? 'Pilih kategori untuk melihat rincian keahlian spesifik'
                  : 'Select category to review domain-specific skillsets'}
              </p>
            </div>

            {/* Category selector */}
            <div className="flex items-center gap-1.5 overflow-x-auto p-1 bg-neutral-100 dark:bg-neutral-800 rounded-xl">
              {SKILL_CATEGORIES.map((cat, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedSkillCategory(index)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors ${
                    selectedSkillCategory === index
                      ? 'bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white shadow-xs'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200'
                  }`}
                >
                  {cat.title[lang].split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Active Skills List */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-neutral-800 dark:text-neutral-200">
              {SKILL_CATEGORIES[selectedSkillCategory].title[lang]}
            </h4>

            <div className="flex flex-wrap gap-2.5">
              {SKILL_CATEGORIES[selectedSkillCategory].skills.map((skill, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800/80 border border-neutral-200/80 dark:border-neutral-700 text-xs font-semibold text-neutral-800 dark:text-neutral-200 shadow-2xs hover:bg-neutral-100 dark:hover:bg-neutral-700/80 transition-colors"
                >
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
