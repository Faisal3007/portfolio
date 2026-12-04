import { Bot, Droplets, Grid3X3, HeartHandshake, QrCode, Sparkles } from 'lucide-react';
import type { ProjectVisualVariant } from '../data/projects';

interface ProjectVisualProps {
  variant: ProjectVisualVariant;
  title: string;
}

export function ProjectVisual({ variant, title }: ProjectVisualProps) {
  switch (variant) {
    case 'agent':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-900 via-[#10182d] to-indigo-950 p-5 text-slate-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <span className="font-mono-tech inline-flex items-center gap-1 rounded-full bg-indigo-500/20 px-2.5 py-0.5 text-[10px] text-indigo-300">
              <Bot className="h-3 w-3" />
              AGENT LOOP
            </span>
          </div>
          <div className="font-mono-tech space-y-1.5 rounded-xl border border-white/10 bg-black/40 p-3 text-[11px] leading-relaxed">
            <p className="text-amber-300">$ marathon run --task &quot;build-api&quot;</p>
            <p className="text-slate-300">&gt; Planning modules &amp; dependencies...</p>
            <p className="text-emerald-300">&gt; Executing &amp; verifying iteration</p>
          </div>
        </div>
      );

    case 'honey':
      return (
        <div className="relative flex h-full w-full items-center justify-between overflow-hidden bg-gradient-to-br from-amber-950/90 via-[#1d1408] to-stone-950 p-5 text-amber-50">
          <div className="space-y-2">
            <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full bg-amber-400/15 px-2.5 py-1 text-[10px] text-amber-300">
              <Droplets className="h-3 w-3" />
              ML CLASSIFIER
            </span>
            <p className="font-display text-lg font-semibold text-amber-100">
              Purity Classification
            </p>
            <div className="flex gap-1.5">
              <span className="h-1.5 w-10 rounded-full bg-amber-400" />
              <span className="h-1.5 w-6 rounded-full bg-amber-400/50" />
              <span className="h-1.5 w-4 rounded-full bg-amber-400/25" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 opacity-90">
            {[0, 1, 2, 3].map((cell) => (
              <div
                key={cell}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-400/25 bg-amber-500/10"
              >
                <Sparkles className="h-4 w-4 text-amber-300" />
              </div>
            ))}
          </div>
        </div>
      );

    case 'qr':
      return (
        <div className="relative flex h-full w-full items-center justify-between overflow-hidden bg-gradient-to-br from-sky-950 via-[#0b1929] to-slate-950 p-5 text-sky-50">
          <div className="space-y-2">
            <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full bg-sky-400/15 px-2.5 py-1 text-[10px] text-sky-300">
              <QrCode className="h-3 w-3" />
              OPENCV + FLASK
            </span>
            <p className="font-display text-lg font-semibold">
              Authenticity Scan
            </p>
            <p className="font-mono-tech text-[11px] text-emerald-300">
              DB VERIFY · REAL-TIME
            </p>
          </div>
          <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-sky-400/30 bg-sky-500/10">
            <QrCode className="h-12 w-12 text-sky-300" />
            <span className="absolute inset-x-2 top-1/2 h-0.5 bg-emerald-400 shadow-[0_0_10px_#34d399]" />
          </div>
        </div>
      );

    case 'paws':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-emerald-950 via-[#0b1e1a] to-slate-950 p-5 text-emerald-50">
          <div className="flex items-center justify-between">
            <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-2.5 py-1 text-[10px] text-emerald-300">
              <HeartHandshake className="h-3 w-3" />
              WEB APPLICATION
            </span>
            <span className="font-mono-tech text-[10px] text-emerald-300/80">
              RESPONSIVE UI
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {['Grooming', 'Training', 'Vet Care'].map((service) => (
              <div
                key={service}
                className="rounded-xl border border-emerald-400/20 bg-emerald-500/10 px-2.5 py-3 text-center text-xs font-medium text-emerald-100"
              >
                {service}
              </div>
            ))}
          </div>
        </div>
      );

    case 'tictactoe':
      return (
        <div className="relative flex h-full w-full items-center justify-between overflow-hidden bg-gradient-to-br from-violet-950 via-[#151029] to-slate-950 p-5 text-violet-50">
          <div className="space-y-2">
            <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full bg-violet-400/15 px-2.5 py-1 text-[10px] text-violet-300">
              <Grid3X3 className="h-3 w-3" />
              MINIMAX AI
            </span>
            <p className="font-display text-lg font-semibold">
              Optimal Search
            </p>
            <p className="font-mono-tech text-[11px] text-violet-300">
              PYGAME GUI
            </p>
          </div>
          <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-violet-400/25 bg-black/30 p-2">
            {['X', 'O', 'X', '', 'O', '', 'O', 'X', 'X'].map((mark, i) => (
              <span
                key={i}
                className="font-mono-tech flex h-6 w-6 items-center justify-center rounded-md bg-violet-500/15 text-xs font-bold text-violet-200"
              >
                {mark}
              </span>
            ))}
          </div>
        </div>
      );

    default:
      return (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 p-5">
          <span className="font-display text-lg font-semibold text-white">
            {title}
          </span>
        </div>
      );
  }
}
