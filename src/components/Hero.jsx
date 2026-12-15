import React from 'react';
import { ArrowRight, Play, TrendingUp, Award, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-emerald-500/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-medium text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Lagos-Based Full-Service Creative & Digital Agency
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-100 leading-[1.1]">
              Visual storytelling & digital strategy that{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-200">
                commands attention.
              </span>
            </h1>

            <p className="text-lg text-zinc-400 max-w-2xl leading-relaxed">
              Frameworks Creative partners with schools, institutions, and ambitious brands to deliver bespoke graphic design, 4K video production, event photography, and data-backed social media growth.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-sm transition-all shadow-lg shadow-emerald-500/20"
              >
                Book a Strategy Call
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#work"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-100 border border-zinc-800 font-semibold text-sm transition-all"
              >
                <Play className="w-4 h-4 text-emerald-400 fill-emerald-400" />
                Explore Case Studies
              </a>
            </div>

            {/* Trust Stats Bar */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-zinc-800/80 max-w-xl">
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-zinc-100">+80%</div>
                <div className="text-xs text-zinc-400 mt-1">Organic Audience Growth</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400">100%</div>
                <div className="text-xs text-zinc-400 mt-1">Bespoke Human Design</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-zinc-100">360°</div>
                <div className="text-xs text-zinc-400 mt-1">Photo, Video & Strategy</div>
              </div>
            </div>
          </div>

          {/* Right Showcase Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-zinc-900/90 border border-zinc-800 p-6 sm:p-8 shadow-2xl">
              <div className="flex items-center justify-between pb-6 border-b border-zinc-800">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                    Agency Performance
                  </span>
                  <h3 className="text-lg font-bold text-zinc-100 mt-0.5">
                    Measured Brand Impact
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <TrendingUp className="w-5 h-5" />
                </div>
              </div>

              <div className="space-y-4 my-6">
                <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 flex items-start gap-3.5">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 mt-0.5">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-zinc-100">
                      Award-Winning Production
                    </div>
                    <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                      Produced promotional films and visual documentation for state-winning educational institutions.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 flex items-start gap-3.5">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 mt-0.5">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-zinc-100">
                      Zero Generic Templates
                    </div>
                    <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                      Every visual asset, reel, and campaign is custom-crafted to reflect your institution&apos;s authentic identity.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <div className="flex items-center justify-between text-xs text-zinc-400 mb-2">
                  <span>Client Retention & Satisfaction</span>
                  <span className="text-emerald-400 font-semibold">98%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-zinc-950 overflow-hidden">
                  <div className="w-[98%] h-full bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}