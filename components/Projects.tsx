'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { Search, ArrowUpRight } from 'lucide-react';
import { Project, ProjectCategory, Language } from '@/lib/types/portfolio';
import { PROJECTS_DATA } from '@/lib/data/portfolioData';
import { filterProjects } from '@/lib/utils/portfolioLogic';
import { ProjectModal } from './ProjectModal';

interface ProjectsProps {
  lang: Language;
}

export const Projects: React.FC<ProjectsProps> = ({ lang }) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const categories: { key: ProjectCategory; label: { id: string; en: string } }[] = [
    { key: 'all', label: { id: 'Semua Proyek', en: 'All Projects' } },
    { key: 'operations', label: { id: 'Operasional & BPJS', en: 'Operations & BPJS' } },
    { key: 'business_dev', label: { id: 'Bisnis & Sponsorship', en: 'Business Dev & Event' } },
    { key: 'research', label: { id: 'Riset Pasar & Strategi', en: 'Market Research' } },
  ];

  const filteredProjects = useMemo(() => {
    return filterProjects(PROJECTS_DATA, selectedCategory, searchQuery);
  }, [selectedCategory, searchQuery]);

  return (
    <section id="projects" className="">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider mb-1">
              <span>{lang === 'id' ? 'Portofolio Terpilih' : 'Selected Works'}</span>
              <span aria-hidden="true">·</span>
              <span>{PROJECTS_DATA.length} {lang === 'id' ? 'Studi Kasus' : 'Case Studies'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-100">
              {lang === 'id' ? 'Proyek & Kontribusi Profesional' : 'Projects & Professional Initiatives'}
            </h2>
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'id' ? 'Cari proyek atau alat...' : 'Search work or tools...'}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-hidden focus:ring-2 focus:ring-neutral-400 dark:focus:ring-neutral-600 transition-all"
            />
          </div>
        </div>

        {/* Filter Tabs (Interactive Segmented Bar) */}
        <div className="flex items-center gap-1.5 p-1.5 bg-neutral-100 dark:bg-neutral-900/80 rounded-2xl overflow-x-auto border border-neutral-200/80 dark:border-neutral-800">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setSelectedCategory(cat.key)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-all ${
                selectedCategory === cat.key
                  ? 'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white shadow-xs'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200'
              }`}
            >
              {cat.label[lang]}
            </button>
          ))}
        </div>

        {/* Projects Grid matching Framer cards */}
        <div className="space-y-6">
          {filteredProjects.length === 0 ? (
            <div className="text-center py-12 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-8 text-neutral-500">
              <p className="text-sm">
                {lang === 'id'
                  ? 'Tidak ada proyek yang sesuai dengan pencarian Anda.'
                  : 'No projects match your current filter or search.'}
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="mt-3 text-xs font-semibold text-neutral-900 dark:text-neutral-100 underline underline-offset-4"
              >
                {lang === 'id' ? 'Reset Filter' : 'Reset Filters'}
              </button>
            </div>
          ) : (
            filteredProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => setActiveModalProject(project)}
                className="group cursor-pointer bg-white dark:bg-neutral-900 border border-neutral-200/90 dark:border-neutral-800 rounded-3xl p-6 sm:p-8 hover:border-neutral-300 dark:hover:border-neutral-700 transition-all shadow-xs hover:shadow-md"
              >
                <div className="flex flex-col md:flex-row gap-6 lg:gap-8 items-start">
                  {/* Project Image Frame */}
                  <div className="w-full md:w-80 aspect-[4/3] rounded-2xl overflow-hidden relative shrink-0 bg-neutral-100 dark:bg-neutral-800 border border-neutral-200/80 dark:border-neutral-800">
                    <Image
                      src={project.image}
                      alt={project.title[lang]}
                      fill
                      sizes="(min-width: 768px) 320px, 100vw"
                      className="object-cover group-hover:scale-103 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-neutral-900/80 text-white text-[11px] font-medium px-2.5 py-1 rounded-md backdrop-blur-xs">
                      {project.organization}
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="flex-1 flex flex-col justify-between h-full space-y-4">
                    <div>
                      {/* Quiet unboxed metadata */}
                      <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 mb-2">
                        <span>{project.period}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.subtitle[lang]}</span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug">
                        {project.title[lang]}
                      </h3>

                      <p className="text-sm text-neutral-600 dark:text-neutral-300 mt-2.5 line-clamp-2 leading-relaxed">
                        {project.summary[lang]}
                      </p>
                    </div>

                    {/* Impact Metrics Row */}
                    <div className="grid grid-cols-3 gap-2 py-3 px-3.5 bg-neutral-50 dark:bg-neutral-800/60 rounded-xl border border-neutral-100 dark:border-neutral-700/60">
                      {project.impactMetrics.map((m, i) => (
                        <div key={i}>
                          <div className="text-xs sm:text-sm font-bold text-neutral-900 dark:text-neutral-100 tabular-nums">
                            {m.value}
                          </div>
                          <div className="text-[10px] text-neutral-500 dark:text-neutral-400 truncate">
                            {m.label[lang]}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Tools and CTA Action */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tools.slice(0, 3).map((tool, idx) => (
                          <span
                            key={idx}
                            className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300"
                          >
                            {tool}
                          </span>
                        ))}
                        {project.tools.length > 3 && (
                          <span className="text-[11px] text-neutral-400 self-center">
                            +{project.tools.length - 3}
                          </span>
                        )}
                      </div>

                      <div className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-900 dark:text-neutral-100 group-hover:translate-x-0.5 transition-transform">
                        <span>{lang === 'id' ? 'Buka Detail' : 'View Case Study'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Interactive Modal */}
      <ProjectModal
        key={activeModalProject?.id ?? 'closed'}
        project={activeModalProject}
        isOpen={Boolean(activeModalProject)}
        onClose={() => setActiveModalProject(null)}
        lang={lang}
      />
    </section>
  );
};
