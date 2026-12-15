import React from 'react';
import { X, CheckCircle2, ArrowUpRight } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-2xl bg-zinc-900 border border-zinc-800 p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-lg bg-zinc-950 text-zinc-400 hover:text-zinc-100 border border-zinc-800"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
          {project.category} • {project.metric}
        </div>

        <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-100 mt-4">
          {project.title}
        </h3>
        <p className="text-sm text-zinc-400 mt-1">Client: {project.client}</p>

        <div className="space-y-5 mt-6 pt-6 border-t border-zinc-800">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
              The Challenge
            </h4>
            <p className="text-sm text-zinc-200 mt-1.5 leading-relaxed">
              {project.challenge}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
              Our Execution
            </h4>
            <p className="text-sm text-zinc-200 mt-1.5 leading-relaxed">
              {project.solution}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3">
              Key Outcomes
            </h4>
            <ul className="space-y-2">
              {project.results.map((res) => (
                <li key={res} className="flex items-center gap-2.5 text-sm text-zinc-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  {res}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-7 flex justify-end">
          <a
            href="#contact"
            onClick={onClose}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-sm transition-colors"
          >
            Request Similar Results
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}