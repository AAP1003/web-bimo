'use client';

import React from 'react';
import { Star, Building2, Award, Briefcase, GraduationCap } from 'lucide-react';
import { Language } from '@/lib/types/portfolio';
import { HIGHLIGHT_TESTIMONIAL } from '@/lib/data/portfolioData';

interface ProofBarProps {
  lang: Language;
}

export const ProofBar: React.FC<ProofBarProps> = ({ lang }) => {
  return (
    <section className="pb-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
        {/* Featured Recommendation / Performance Highlight Card */}

        {/* Organization & System Strip */}
        <div className="bg-neutral-100/70 dark:bg-neutral-900/60 border border-neutral-200/70 dark:border-neutral-800/80 rounded-2xl p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-around gap-y-3 gap-x-6 text-xs font-semibold text-neutral-600 dark:text-neutral-400">
            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-neutral-400" />
              <span>BPJS Ketenagakerjaan</span>
            </div>
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-neutral-400" />
              <span>Universitas Esa Unggul</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-neutral-400" />
              <span>BNSP Republik Indonesia</span>
            </div>
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-neutral-400" />
              <span>SMILE & Lapak Asik System</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
