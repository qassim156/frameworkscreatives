
import React from 'react';

export default function Footer() {
  return (
    <footer className="py-10 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-md bg-emerald-500 flex items-center justify-center text-zinc-950 font-black text-xs">
            FC
          </div>
          <span className="text-sm font-bold text-zinc-200">
            Frameworks Creative
          </span>
        </div>

        <p className="text-xs text-zinc-500">
          © {new Date().getFullYear()} Frameworks Creative. All rights reserved.
        </p>

        <div className="flex items-center gap-6 text-xs text-zinc-400">
          <a href="#services" className="hover:text-emerald-400 transition-colors">
            Services
          </a>
          <a href="#work" className="hover:text-emerald-400 transition-colors">
            Work
          </a>
          <a href="#packages" className="hover:text-emerald-400 transition-colors">
            Packages
          </a>
        </div>
      </div>
    </footer>
  );
}