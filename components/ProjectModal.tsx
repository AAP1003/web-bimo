'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { X, CheckCircle, ArrowRight } from 'lucide-react';
import { Project, Language } from '@/lib/types/portfolio';

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  isOpen,
  onClose,
  lang,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'responsibilities' | 'tools'>('overview');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-neutral-950/75 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl transition-colors"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with Close */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-100 dark:border-neutral-800/80 shrink-0">
          <div className="flex items-center gap-2 text-xs font-semibold text-neutral-500 dark:text-neutral-400">
            <span>{project.organization}</span>
            <span aria-hidden="true">·</span>
            <span>{project.period}</span>
          </div>

          <button
            onClick={onClose}
            aria-label="Tutup modal studi kasus"
            className="p-1.5 rounded-full text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
          {/* Main Visual Image */}
          <div className="rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 aspect-[16/9] sm:aspect-[21/9] max-h-56 sm:max-h-64 relative bg-neutral-100 dark:bg-neutral-800">
            <Image
              src={project.image}
              alt={project.title[lang]}
              fill
              sizes="(min-width: 768px) 768px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/70 via-transparent to-transparent flex items-end p-4 sm:p-5">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-white/90 dark:bg-neutral-900/90 text-neutral-900 dark:text-white backdrop-blur-xs">
                {project.subtitle[lang]}
              </span>
            </div>
          </div>
          {project.gallery && project.gallery.length > 0 && (
            <div className="grid grid-cols-3 gap-2">
              {project.gallery.map((image, index) => (
                <div
                  key={image}
                  className="relative aspect-[4/3] overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-800"
                >
                  <Image
                    src={image}
                    alt={`${project.title[lang]} - foto ${index + 2}`}
                    fill
                    sizes="(min-width: 768px) 240px, 33vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}

          {/* Title & Organization */}
          <div>
            <h2
              id="modal-project-title"
              className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 leading-snug"
            >
              {project.title[lang]}
            </h2>
            <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400 mt-1">
              {project.subtitle[lang]} — {project.organization}
            </p>
          </div>

          {/* Interactive Metric Highlights */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200/80 dark:border-neutral-700/60">
            {project.impactMetrics.map((metric, idx) => (
              <div key={idx} className="text-center sm:text-left">
                <div className="text-lg sm:text-xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 tabular-nums">
                  {metric.value}
                </div>
                <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                  {metric.label[lang]}
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Tab Switcher */}
          <div className="flex items-center gap-1 p-1 bg-neutral-100 dark:bg-neutral-800/80 rounded-xl">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors ${
                activeTab === 'overview'
                  ? 'bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white shadow-xs'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200'
              }`}
            >
              {lang === 'id' ? 'Ikhtisar Proyek' : 'Project Overview'}
            </button>
            <button
              onClick={() => setActiveTab('responsibilities')}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors ${
                activeTab === 'responsibilities'
                  ? 'bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white shadow-xs'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200'
              }`}
            >
              {lang === 'id' ? 'Tanggung Jawab' : 'Responsibilities'}
            </button>
            <button
              onClick={() => setActiveTab('tools')}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors ${
                activeTab === 'tools'
                  ? 'bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white shadow-xs'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200'
              }`}
            >
              {lang === 'id' ? 'Alat & Hasil' : 'Tools & Impact'}
            </button>
          </div>

          {/* Tab Content Panels */}
          {activeTab === 'overview' && (
            <div className="space-y-4 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed animate-in fade-in duration-150">
              <p>{project.summary[lang]}</p>
              <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-800/40">
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 block mb-1">
                  {lang === 'id' ? 'Dampak & Hasil Utama' : 'Key Outcome & Impact'}
                </span>
                <p className="font-medium text-neutral-900 dark:text-neutral-100">
                  {project.keyOutcome[lang]}
                </p>
              </div>
            </div>
          )}

          {activeTab === 'responsibilities' && (
            <div className="space-y-3 animate-in fade-in duration-150">
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 block mb-1">
                {lang === 'id' ? 'Aktivitas Kerja Spesifik' : 'Specific Work Activities'}
              </span>
              <ul className="space-y-2.5">
                {project.responsibilities[lang].map((resp, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                    <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'tools' && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 block mb-2">
                  {lang === 'id' ? 'Perangkat Lunak & Sistem Operasional' : 'Software & Enterprise Tools'}
                </span>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 text-xs font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 rounded-lg border border-neutral-200/80 dark:border-neutral-700"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-800/40 border border-neutral-200 dark:border-neutral-800">
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 block mb-1">
                  {lang === 'id' ? 'Relevansi untuk Program Management Trainee' : 'Relevance to Management Trainee Roles'}
                </span>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {lang === 'id'
                    ? 'Menunjukkan penguasaan disiplin administrasi, pemecahan masalah operasional, dan kepemimpinan komersial yang adaptif untuk unit bisnis korporasi.'
                    : 'Demonstrates administrative rigor, operational problem-solving, and commercial leadership suited for fast-paced corporate business units.'}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-neutral-100 dark:border-neutral-800/80 bg-neutral-50 dark:bg-neutral-900/80 shrink-0">
          <a
            href="#contact"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-900 dark:text-white hover:underline"
          >
            <span>{lang === 'id' ? 'Diskusikan Proyek Ini dengan Bimo' : 'Discuss This Project with Bimo'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold rounded-xl bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors"
          >
            {lang === 'id' ? 'Tutup' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
