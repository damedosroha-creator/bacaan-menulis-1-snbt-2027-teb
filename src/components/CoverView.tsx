import { ArrowRight, BookOpen, Clock, Maximize2, Minimize2, RotateCcw } from 'lucide-react';
import { PDF_META } from '../data/stimulusGroups';

interface CoverViewProps {
  practiceAnsweredCount: number;
  tryoutAnsweredCount: number;
  tryoutSubmitted: boolean;
  isFullscreen: boolean;
  onStartPractice: () => void;
  onStartTryout: () => void;
  onToggleFullscreen: () => void;
  onOpenResetModal: () => void;
}

export function CoverView({
  practiceAnsweredCount,
  tryoutAnsweredCount,
  tryoutSubmitted,
  isFullscreen,
  onStartPractice,
  onStartTryout,
  onToggleFullscreen,
  onOpenResetModal,
}: CoverViewProps) {
  const hasProgress =
    practiceAnsweredCount > 0 || tryoutAnsweredCount > 0 || tryoutSubmitted;

  return (
    <div className="relative min-h-dvh overflow-x-clip">
      {/* Subtle architectural background grid */}
      <div
        className="hero-grid-pattern pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-sky-500/12 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-1/5 bottom-0 h-80 w-80 rounded-full bg-teal-400/10 blur-[110px]"
        aria-hidden="true"
      />

      {/* Minimal Top Bar */}
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <span className="font-display text-sm font-bold tracking-tight text-slate-100 whitespace-nowrap shrink-0">
          GACOR MISTER JONAS 1
        </span>

        <div className="flex items-center gap-2 shrink-0">
          {hasProgress && (
            <button
              type="button"
              onClick={onOpenResetModal}
              aria-label="Reset progres"
              title="Reset progres"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/60 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-rose-500/50 hover:text-rose-200 focus-visible:outline-2 focus-visible:outline-sky-400 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Reset Progres</span>
            </button>
          )}
          <button
            type="button"
            onClick={onToggleFullscreen}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/60 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-sky-500/50 hover:text-white focus-visible:outline-2 focus-visible:outline-sky-400 whitespace-nowrap shrink-0"
            aria-label={isFullscreen ? 'Keluar dari mode layar penuh' : 'Masuk mode layar penuh'}
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">
              {isFullscreen ? 'Keluar Fullscreen' : 'Fullscreen'}
            </span>
          </button>
        </div>
      </header>

      {/* Main Cover Composition */}
      <main className="relative z-10 mx-auto flex min-h-[calc(100dvh-9rem)] max-w-6xl flex-col justify-center px-5 pb-12 pt-4 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Title & Primary Actions */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.18em] text-sky-300 uppercase">
              SNBT 2027 · {PDF_META.sourceLabel}
            </p>

            <h1 className="font-display mt-4 text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.3rem]">
              PEMAHAMAN BACAAN
              <br />
              DAN MENULIS
              <span className="mt-1 block bg-gradient-to-r from-sky-300 via-teal-200 to-amber-200 bg-clip-text text-transparent">
                GACOR MISTER JONAS 1
              </span>
            </h1>

            <p className="mt-5 max-w-[56ch] text-pretty text-base leading-relaxed text-slate-300 sm:text-lg">
              Latihan soal dan simulasi Try Out berbasis naskah asli PDF, lengkap dengan
              pengelompokan stimulus, pembahasan Formal &amp; Cara Cepat, narator suara
              otomatis, serta estimasi skor IRT 200–800.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartPractice}
                className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-sky-400 to-teal-300 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-sky-500/20 transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 whitespace-nowrap shrink-0"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                {practiceAnsweredCount > 0 ? 'LANJUTKAN LATIHAN' : 'MULAI LATIHAN'}
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={onStartTryout}
                className="inline-flex items-center gap-2.5 rounded-xl border border-slate-600/90 bg-slate-900/70 px-6 py-3.5 text-sm font-bold text-slate-100 transition-colors hover:border-amber-300/70 hover:bg-slate-800/80 hover:text-amber-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 whitespace-nowrap shrink-0"
              >
                <Clock className="h-4 w-4 text-amber-300" aria-hidden="true" />
                {tryoutAnsweredCount > 0 && !tryoutSubmitted ? 'LANJUTKAN TRY OUT' : 'TRY OUT'}
              </button>
            </div>

            {hasProgress && (
              <p className="mt-4 font-mono-num text-xs text-slate-400">
                Progres tersimpan · Latihan {practiceAnsweredCount}/20 terjawab · Try Out{' '}
                {tryoutSubmitted ? 'selesai' : `${tryoutAnsweredCount}/20 terjawab`}
              </p>
            )}
          </div>

          {/* Right: Editorial Academic Emblem Card */}
          <div className="lg:col-span-5">
            <div className="energy-frame energy-frame-sapphire animate-gentle-float">
              <div className="energy-frame-inner p-6 sm:p-7">
                <div className="flex items-center justify-between border-b border-slate-800/90 pb-4">
                  <span className="font-mono-num text-xs font-medium text-sky-300">
                    EDISI SNBT 2027
                  </span>
                  <span className="text-xs text-slate-400">{PDF_META.pageInfo}</span>
                </div>

                {/* Custom crisp literary vector graphic */}
                <div className="my-6 flex items-center justify-center">
                  <svg
                    viewBox="0 0 260 150"
                    className="h-auto w-full max-w-[260px]"
                    role="img"
                    aria-label="Ilustrasi literasi buku terbuka dan gelombang kecerdasan verbal"
                  >
                    <defs>
                      <linearGradient id="coverBookGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0.85" />
                      </linearGradient>
                      <linearGradient id="coverArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.15" />
                        <stop offset="50%" stopColor="#fbbf24" stopOpacity="0.85" />
                        <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0.15" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 28 72 Q 130 12 232 72"
                      fill="none"
                      stroke="url(#coverArcGrad)"
                      strokeWidth="2"
                      strokeDasharray="6 5"
                    />
                    <path
                      d="M 50 78 Q 130 30 210 78"
                      fill="none"
                      stroke="#38bdf8"
                      strokeOpacity="0.28"
                      strokeWidth="1.5"
                    />
                    {/* Open book base */}
                    <path
                      d="M 130 58 C 102 44, 62 46, 38 60 L 38 118 C 64 106, 102 106, 130 122 C 158 106, 196 106, 222 118 L 222 60 C 198 46, 158 44, 130 58 Z"
                      fill="#0f1b33"
                      stroke="url(#coverBookGrad)"
                      strokeWidth="2.2"
                      strokeLinejoin="round"
                    />
                    <line
                      x1="130"
                      y1="58"
                      x2="130"
                      y2="122"
                      stroke="#38bdf8"
                      strokeOpacity="0.7"
                      strokeWidth="2"
                    />
                    {/* Stylized reading lines */}
                    <g stroke="#94a3b8" strokeOpacity="0.45" strokeWidth="2.4" strokeLinecap="round">
                      <line x1="56" y1="74" x2="112" y2="70" />
                      <line x1="56" y1="86" x2="106" y2="82" />
                      <line x1="56" y1="98" x2="112" y2="94" />
                      <line x1="148" y1="70" x2="204" y2="74" />
                      <line x1="148" y1="82" x2="198" y2="86" />
                      <line x1="148" y1="94" x2="204" y2="98" />
                    </g>
                    {/* Top compass spark */}
                    <circle cx="130" cy="36" r="6" fill="#fbbf24" fillOpacity="0.9" />
                    <circle cx="130" cy="36" r="14" fill="#fbbf24" fillOpacity="0.16" />
                  </svg>
                </div>

                <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-slate-800/90 pt-4 text-left">
                  <div>
                    <dt className="text-[11px] text-slate-400">Jumlah Soal</dt>
                    <dd className="font-mono-num text-lg font-bold text-white">
                      {PDF_META.totalQuestions} Soal Asli
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] text-slate-400">Waktu Try Out</dt>
                    <dd className="font-mono-num text-lg font-bold text-white">
                      {PDF_META.durationMinutes} Menit
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] text-slate-400">Bentuk Soal</dt>
                    <dd className="text-sm font-semibold text-slate-100">
                      18 PG &amp; 2 Isian Angka
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] text-slate-400">Skala Estimasi</dt>
                    <dd className="font-mono-num text-sm font-semibold text-teal-300">
                      IRT 200–800
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Single-Row Footer Identity */}
        <footer className="mt-14 border-t border-slate-800/80 pt-5 text-center text-xs font-medium tracking-wide text-slate-400">
          SNBT 2027 – BELAJAR CERDAS, BERLATIH TUNTAS, LOLOS KAMPUS IMPIAN!
        </footer>
      </main>
    </div>
  );
}
