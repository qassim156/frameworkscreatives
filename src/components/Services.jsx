import React from 'react';
import { TrendingUp, Palette, Camera, Video, Megaphone, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../data/agencyData';

const ICON_MAP = {
  TrendingUp: TrendingUp,
  Palette: Palette,
  Camera: Camera,
  Video: Video,
  Megaphone: Megaphone,
};

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
            What We Do
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-100 mt-2 tracking-tight">
            Five core disciplines under one creative roof.
          </h2>
          <p className="text-zinc-400 mt-3 text-base leading-relaxed">
            No fragmented freelancers. We align your visual production, graphic identity, and social distribution into a single cohesive growth engine.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {SERVICES.map((service) => {
            const IconComponent = ICON_MAP[service.iconName] || TrendingUp;
            return (
              <div
                key={service.id}
                className="group p-6 sm:p-7 rounded-2xl bg-zinc-900/60 hover:bg-zinc-900 border border-zinc-800/80 hover:border-emerald-500/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-zinc-950 border border-zinc-800 group-hover:border-emerald-500/40 flex items-center justify-center text-emerald-400 mb-6 transition-colors">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-zinc-400 mt-3 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <ul className="mt-6 pt-5 border-t border-zinc-800/80 space-y-2">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs text-zinc-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}