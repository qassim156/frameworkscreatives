import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { RETAINER_TIERS } from '../data/agencyData';

export default function Retainers({ onSelectTier }) {
  return (
    <section id="packages" className="py-20 lg:py-28 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
            Engagement Models
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-100 mt-2 tracking-tight">
            Flexible partnerships built around your goals.
          </h2>
          <p className="text-zinc-400 mt-3 text-base">
            Whether you need high-impact coverage for a single milestone event or an ongoing monthly creative team, we scale to fit your workflow.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mt-14">
          {RETAINER_TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-all ${
                tier.highlighted
                  ? 'bg-zinc-900 border-2 border-emerald-500 shadow-2xl shadow-emerald-500/10 relative'
                  : 'bg-zinc-900/50 border border-zinc-800'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-bold text-zinc-100">{tier.name}</h3>
                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full ${
                      tier.highlighted
                        ? 'bg-emerald-500 text-zinc-950'
                        : 'bg-zinc-800 text-zinc-300'
                    }`}
                  >
                    {tier.priceLabel}
                  </span>
                </div>
                <p className="text-xs text-emerald-400 font-medium mt-1.5">{tier.subtitle}</p>
                <p className="text-sm text-zinc-400 mt-4 leading-relaxed">{tier.description}</p>

                <ul className="mt-6 pt-6 border-t border-zinc-800 space-y-3.5">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-zinc-300">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                onClick={() => onSelectTier && onSelectTier(tier.name)}
                className={`mt-8 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold text-sm transition-all ${
                  tier.highlighted
                    ? 'bg-emerald-500 hover:bg-emerald-400 text-zinc-950'
                    : 'bg-zinc-950 hover:bg-zinc-800 text-zinc-100 border border-zinc-800'
                }`}
              >
                {tier.cta}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}