import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, CATEGORIES } from '../data/agencyData';
import ProjectModal from './ProjectModal';

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="work" className="py-20 lg:py-28 bg-zinc-900/30 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Selected Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-100 mt-2 tracking-tight">
              Proof in performance & craft.
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                  activeCategory === category
                    ? 'bg-emerald-500 text-zinc-950 shadow-md shadow-emerald-500/20'
                    : 'bg-zinc-900 text-zinc-400 hover:text-zinc-100 border border-zinc-800'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8 mt-12">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer rounded-2xl bg-zinc-950 border border-zinc-800 hover:border-emerald-500/50 overflow-hidden transition-all duration-300 flex flex-col justify-between"
            >
              {/* Visual Header Banner */}
              <div
                className={`h-48 p-6 bg-gradient-to-br ${project.gradient} border-b border-zinc-800/80 flex flex-col justify-between relative`}
              >
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-zinc-950/80 backdrop-blur-sm border border-zinc-800 text-xs font-medium text-zinc-200">
                    {project.category}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-xs font-bold text-emerald-400">
                    {project.metric}
                  </span>
                </div>

                <div className="flex items-end justify-between">
                  <span className="text-xs font-medium text-zinc-400">{project.client}</span>
                  <span className="w-9 h-9 rounded-full bg-zinc-950/90 border border-zinc-800 group-hover:bg-emerald-500 group-hover:text-zinc-950 text-zinc-200 flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7">
                <h3 className="text-xl font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-zinc-400 mt-2.5 leading-relaxed">
                  {project.summary}
                </p>

                <div className="flex flex-wrap gap-2 mt-5 pt-5 border-t border-zinc-900">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-zinc-900 text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}