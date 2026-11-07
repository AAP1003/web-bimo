'use client';

import React, { useEffect, useState } from 'react';
import { X, Download, FileText, ExternalLink } from 'lucide-react';
import { Language } from '@/lib/types/portfolio';
import {
  PERSONAL_INFO,
  RESUME_PDF_PATH,
  EXPERIENCES_DATA,
  EDUCATION_DATA,
  CERTIFICATIONS_DATA,
} from '@/lib/data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose, lang }) => {
  const [viewMode, setViewMode] = useState<'structured' | 'pdf'>('structured');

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

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-resume-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-neutral-950/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-hidden flex flex-col shadow-2xl transition-colors"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-100 dark:border-neutral-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-neutral-800 dark:text-neutral-200">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h2
                id="modal-resume-title"
                className="text-base font-bold text-neutral-900 dark:text-neutral-100"
              >
                Curriculum Vitae — {PERSONAL_INFO.name}
              </h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                {lang === 'id' ? 'Format Resmi Terverifikasi' : 'Official Verified Profile'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* View Switcher */}
            <div className="flex items-center p-1 bg-neutral-100 dark:bg-neutral-800 rounded-xl text-xs font-semibold">
              <button
                onClick={() => setViewMode('structured')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  viewMode === 'structured'
                    ? 'bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white shadow-xs'
                    : 'text-neutral-600 dark:text-neutral-400'
                }`}
              >
                {lang === 'id' ? 'Ikhtisar' : 'Summary'}
              </button>
              <button
                onClick={() => setViewMode('pdf')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  viewMode === 'pdf'
                    ? 'bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white shadow-xs'
                    : 'text-neutral-600 dark:text-neutral-400'
                }`}
              >
                PDF View
              </button>
            </div>

            <a
              href={RESUME_PDF_PATH}
              download="CV_Bimo_Aryo_Tedjo.pdf"
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950 rounded-xl hover:opacity-90 transition-opacity"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{lang === 'id' ? 'Unduh PDF' : 'Download PDF'}</span>
            </a>

            <button
              onClick={onClose}
              aria-label="Tutup resume modal"
              className="p-1.5 rounded-full text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto p-6 sm:p-8 flex-1">
          {viewMode === 'pdf' ? (
            <div className="w-full h-[65vh] rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800">
              <iframe
                src={`${RESUME_PDF_PATH}#toolbar=1`}
                title="Bimo Aryo Tedjo Resume PDF"
                className="w-full h-full bg-neutral-100 dark:bg-neutral-800"
              />
            </div>
          ) : (
            <div className="space-y-8 max-w-3xl mx-auto">
              {/* Header Profile Info */}
              <div className="border-b border-neutral-200 dark:border-neutral-800 pb-6">
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-100">
                  {PERSONAL_INFO.name}
                </h1>
                <p className="text-sm font-semibold text-neutral-600 dark:text-neutral-300 mt-1">
                  {PERSONAL_INFO.tagline[lang]}
                </p>
                <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-neutral-500 dark:text-neutral-400 mt-3">
                  <span>{PERSONAL_INFO.location}</span>
                  <span aria-hidden="true">·</span>
                  <span>{PERSONAL_INFO.email}</span>
                  <span aria-hidden="true">·</span>
                  <span>{PERSONAL_INFO.phoneFormatted}</span>
                  <span aria-hidden="true">·</span>
                  <a
                    href={PERSONAL_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-0.5"
                  >
                    <span>LinkedIn Profile</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Summary */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-2">
                  {lang === 'id' ? 'Ringkasan Profesional' : 'Professional Summary'}
                </h3>
                <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {PERSONAL_INFO.heroSubheadline[lang]}
                </p>
              </div>

              {/* Experience */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-3">
                  {lang === 'id' ? 'Pengalaman Kerja & Magang' : 'Work & Internship Experience'}
                </h3>
                <div className="space-y-5">
                  {EXPERIENCES_DATA.map((exp) => (
                    <div key={exp.id} className="space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                        <div className="font-bold text-sm text-neutral-900 dark:text-neutral-100">
                          {exp.role[lang]} — <span className="font-medium text-neutral-600 dark:text-neutral-300">{exp.organization}</span>
                        </div>
                        <div className="text-xs text-neutral-500 dark:text-neutral-400">
                          {exp.period}
                        </div>
                      </div>
                      <ul className="space-y-1.5 pl-4 list-disc text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
                        {exp.bulletPoints[lang].map((bp, i) => (
                          <li key={i}>{bp}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-2">
                  {lang === 'id' ? 'Pendidikan' : 'Education'}
                </h3>
                {EDUCATION_DATA.map((edu) => (
                  <div key={edu.id} className="text-xs text-neutral-700 dark:text-neutral-300 space-y-1">
                    <div className="flex justify-between font-bold text-sm text-neutral-900 dark:text-neutral-100">
                      <span>{edu.institution}</span>
                      <span className="font-normal text-xs text-neutral-500">{edu.period}</span>
                    </div>
                    <div className="font-medium text-neutral-600 dark:text-neutral-300">
                      {edu.degree[lang]} — {edu.faculty[lang]}
                    </div>
                  </div>
                ))}
              </div>

              {/* Certifications */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-2">
                  {lang === 'id' ? 'Sertifikasi Profesi' : 'Certifications'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {CERTIFICATIONS_DATA.map((cert) => (
                    <div
                      key={cert.id}
                      className="p-3 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-800/40"
                    >
                      <div className="font-bold text-neutral-900 dark:text-neutral-100">
                        {cert.name}
                      </div>
                      <div className="text-neutral-500 dark:text-neutral-400 mt-0.5">
                        {cert.issuer}
                      </div>
                      <div className="text-emerald-600 dark:text-emerald-400 font-semibold mt-1">
                        {cert.status[lang]}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-neutral-100 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/80 shrink-0">
          <div className="text-xs text-neutral-500 dark:text-neutral-400">
            {lang === 'id' ? 'File PDF tersedia untuk diunduh langsung' : 'PDF ready for recruiter download'}
          </div>

          <div className="flex items-center gap-3">
            <a
              href={RESUME_PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
              <span>{lang === 'id' ? 'Buka Tab Baru' : 'Open in New Tab'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={onClose}
              className="px-4 py-1.5 text-xs font-semibold rounded-xl bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors"
            >
              {lang === 'id' ? 'Tutup' : 'Close'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
