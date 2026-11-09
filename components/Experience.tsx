'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { GraduationCap, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { Language } from '@/lib/types/portfolio';
import { EXPERIENCES_DATA, EDUCATION_DATA } from '@/lib/data/portfolioData';

interface ExperienceProps {
  lang: Language;
}

export const Experience: React.FC<ExperienceProps> = ({ lang }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'work' | 'leadership'>('all');

  const filteredExperiences = EXPERIENCES_DATA.filter((exp) => {
    if (activeTab === 'work') return exp.id === 'bpjs-intern';
    if (activeTab === 'leadership') return exp.id !== 'bpjs-intern';
    return true;
  });

  return (
    <section id="experience" className="py-14 sm:py-20 bg-neutral-100/50 dark:bg-neutral-900/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider mb-1">
              <span>{lang === 'id' ? 'Rekam Jejak Profesional' : 'Career Progression'}</span>
              <span aria-hidden="true">·</span>
              <span>{lang === 'id' ? 'Pengalaman & Pendidikan' : 'Experience & Education'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-100">
              {lang === 'id' ? 'Pengalaman Kerja & Kepemimpinan' : 'Work & Leadership Experience'}
            </h2>
          </div>

          {/* Tab Filter */}
          <div className="flex items-center gap-1 p-1 bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 shadow-2xs">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                activeTab === 'all'
                  ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200'
              }`}
            >
              {lang === 'id' ? 'Semua' : 'All'}
            </button>
            <button
              onClick={() => setActiveTab('work')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                activeTab === 'work'
                  ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200'
              }`}
            >
              {lang === 'id' ? 'Kerja / Magang' : 'Internship'}
            </button>
            <button
              onClick={() => setActiveTab('leadership')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                activeTab === 'leadership'
                  ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200'
              }`}
            >
              {lang === 'id' ? 'Organisasi Kampus' : 'Leadership'}
            </button>
          </div>
        </div>

        {/* Experience Cards */}
        <div className="space-y-6">
          {filteredExperiences.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-neutral-900 border border-neutral-200/90 dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-xs"
            >
              {item.image && (
                <div className="relative mb-6 aspect-[16/7] overflow-hidden rounded-2xl border border-neutral-200/80 dark:border-neutral-800">
                  <Image
                    src={item.image}
                    alt={item.role[lang]}
                    fill
                    sizes="(min-width: 768px) 768px, 100vw"
                    className="object-cover"
                    loading="lazy"
                  />
                </div>
              )}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-neutral-100 dark:border-neutral-800">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg sm:text-xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                      {item.role[lang]}
                    </h3>
                    {item.badge && (
                      <span className="hidden sm:inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200/70 dark:border-blue-900/50">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <div className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 mt-1">
                    {item.organization}
                  </div>
                </div>

                <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                  <span className="flex items-center gap-1 font-medium">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{item.period}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{item.location}</span>
                  </span>
                </div>
              </div>

              {/* Bullet Points */}
              <ul className="mt-5 space-y-3">
                {item.bulletPoints[lang].map((point, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2.5 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-neutral-400 dark:text-neutral-500 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Skills Tags */}
              <div className="mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-800/80 flex flex-wrap gap-2">
                {item.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-medium px-2.5 py-1 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Education Highlight Card */}
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200/90 dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider mb-2">
            <GraduationCap className="w-4 h-4" />
            <span>{lang === 'id' ? 'Latar Belakang Pendidikan Formal' : 'Formal Higher Education'}</span>
          </div>

          {EDUCATION_DATA.map((edu) => (
            <div key={edu.id} className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                    {edu.degree[lang]}
                  </h3>
                  <p className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 mt-0.5">
                    {edu.institution} — {edu.faculty[lang]}
                  </p>
                </div>
                <div className="flex flex-col sm:items-end text-xs text-neutral-500 dark:text-neutral-400">
                  <span className="font-semibold text-neutral-900 dark:text-neutral-100">{edu.period}</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-medium">{edu.status[lang]}</span>
                </div>
              </div>

              <ul className="space-y-2 pt-2">
                {edu.highlights[lang].map((h, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-neutral-600 dark:text-neutral-300"
                  >
                    <span className="text-neutral-400 mt-1" aria-hidden="true">•</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
