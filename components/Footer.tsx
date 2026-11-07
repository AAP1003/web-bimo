'use client';

import React, { useState, useEffect } from 'react';
import { ArrowUp, Linkedin, MessageCircle, FileText } from 'lucide-react';
import { PERSONAL_INFO } from '@/lib/data/portfolioData';

interface FooterProps {
  onOpenResume: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenResume }) => {
  const [jakartaTime, setJakartaTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Jakarta',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      };
      setJakartaTime(new Intl.DateTimeFormat('id-ID', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 py-10 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center sm:text-left">
          <div className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
            {PERSONAL_INFO.name}
          </div>
          <div className="text-xs text-neutral-500 dark:text-neutral-400">
            <span>Jakarta Pusat, DKI Jakarta</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>WIB (UTC+7): {jakartaTime || '14:20:00'}</span>
          </div>
        </div>

        {/* Social and Action Links */}
        <div className="flex items-center gap-4 text-xs font-semibold text-neutral-600 dark:text-neutral-400">
          <a
            href={PERSONAL_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center gap-1"
          >
            <Linkedin className="w-3.5 h-3.5" />
            <span>LinkedIn</span>
          </a>

          <a
            href={`https://wa.me/6288709616266`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors flex items-center gap-1"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>

          <button
            onClick={onOpenResume}
            className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors flex items-center gap-1"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>CV PDF</span>
          </button>

          <button
            onClick={scrollToTop}
            aria-label="Kembali ke atas"
            className="p-2 rounded-xl bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
