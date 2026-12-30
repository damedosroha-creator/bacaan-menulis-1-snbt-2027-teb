import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  Home,
  MinusCircle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { IrtResultSummary } from '../types/quiz';

interface ResultsViewProps {
  mode: 'practice' | 'tryout';
  result: IrtResultSummary;
  onReviewQuestion: (questionId: number) => void;
  onRetakeTryout: () => void;
  onGoPractice: () => void;
  onGoHome: () => void;
  onOpenResetModal: () => void;
}

export function ResultsView({
  mode,
  result,
  onReviewQuestion,
  onRetakeTryout,
  onGoPractice,
  onGoHome,
  onOpenResetModal,
}: ResultsViewProps) {
  const scorePct = Math.max(0, Math.min(1, (result.score - 200) / 600));
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - scorePct);

  return (
    <div className="min-h-dvh pb-14">
      <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-[#070d19]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-200 transition-colors hover:text-white whitespace-nowrap shrink-0"
          >
            <Home className="h-4 w-4 text-sky-400" aria-hidden="true" />
            Cover
          </button>

          <span className="hidden font-display text-sm font-bold text-slate-100 sm:inline whitespace-nowrap shrink-0">
            Hasil Evaluasi {mode === 'tryout' ? 'Try Out' : 'Latihan'} SNBT 2027
          </span>

          <button
            type="button"
            onClick={onOpenResetModal}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-rose-500/60 hover:text-rose-200 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Progres
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-5 pt-8 sm:px-8">
        {/* Hero Score Card */}
        <section className="energy-frame energy-frame-teal energy-frame-slow">
          <div className="energy-frame-inner p-6 sm:p-8">
            <div className="grid items-center gap-8 md:grid-cols-12">
              <div className="flex flex-col items-center justify-center md:col-span-4">
                <div className="relative h-40 w-40">
                  <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90">
                    <circle
                      cx="70"
                      cy="70"
                      r={radius}
                      fill="none"
                      stroke="rgba(148,163,184,0.16)"
                      strokeWidth="12"
                    />
                    <circle
                      cx="70"
                      cy="70"
                      r={radius}
                      fill="none"
                      stroke="url(#irtScoreGrad)"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={dashOffset}
                      className="transition-all duration-700 ease-out"
                    />
                    <defs>
                      <linearGradient id="irtScoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#38bdf8" />
                        <stop offset="100%" stopColor="#2dd4bf" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-[11px] font-medium text-slate-400">
                      Skor IRT
                    </span>
                    <span className="font-mono-num text-4xl font-bold text-white">
                      {result.score}
                    </span>
                    <span className="font-mono-num text-[11px] text-slate-400">
                      200 – 800
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 md:col-span-8">
                <div>
                  <p className="text-xs font-semibold text-teal-300">
                    Kategori Kemampuan: {result.tierLabel}
                  </p>
                  <h1 className="font-display mt-1 text-2xl font-bold text-white sm:text-3xl">
                    Evaluasi {mode === 'tryout' ? 'Simulasi Try Out' : 'Latihan Soal'} PBM
                  </h1>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {result.evaluationText}
                  </p>
                </div>

                {/* Transparent IRT disclaimer */}
                <p className="rounded-xl border border-amber-500/25 bg-amber-500/8 px-3.5 py-2.5 text-xs leading-relaxed text-amber-100">
                  <strong>Catatan Transparansi Skor:</strong> Skor ini merupakan{' '}
                  <strong>estimasi latihan</strong> (bukan skor resmi SNBT) menggunakan model{' '}
                  <strong>Item Response Theory (IRT) 2PL simulasi</strong> dengan estimasi MAP
                  (Newton-Raphson, prior normal baku) berdasarkan bobot tingkat kesulitan (
                  <span className="font-mono-num">b</span>) dan daya pembeda (
                  <span className="font-mono-num">a</span>) tiap soal. Nilai kemampuan laten saat
                  ini: <span className="font-mono-num">θ = {result.theta.toFixed(2)}</span> (SE{' '}
                  <span className="font-mono-num">{result.standardError.toFixed(2)}</span>).
                </p>

                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={onGoPractice}
                    className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-bold text-slate-950 transition-colors hover:bg-sky-400 whitespace-nowrap shrink-0"
                  >
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    Buka Pembahasan Soal
                  </button>
                  <button
                    type="button"
                    onClick={onRetakeTryout}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-600 px-4 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-amber-300/70 hover:text-amber-100 whitespace-nowrap shrink-0"
                  >
                    <Clock className="h-4 w-4 text-amber-300" aria-hidden="true" />
                    Ulangi Try Out
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Summary Metric Strip */}
        <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-800 bg-[#0d1627] p-5">
            <p className="flex items-center gap-1.5 text-xs text-emerald-300">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Benar
            </p>
            <p className="font-mono-num mt-2 text-3xl font-bold text-white">
              {result.correctCount}
            </p>
            <p className="font-mono-num mt-1 text-xs text-slate-400">
              dari {result.totalQuestions} soal
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#0d1627] p-5">
            <p className="flex items-center gap-1.5 text-xs text-rose-300">
              <XCircle className="h-4 w-4" aria-hidden="true" />
              Salah
            </p>
            <p className="font-mono-num mt-2 text-3xl font-bold text-white">
              {result.wrongCount}
            </p>
            <p className="text-xs text-slate-400 mt-1">perlu evaluasi</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#0d1627] p-5">
            <p className="flex items-center gap-1.5 text-xs text-slate-300">
              <MinusCircle className="h-4 w-4" aria-hidden="true" />
              Kosong
            </p>
            <p className="font-mono-num mt-2 text-3xl font-bold text-white">
              {result.blankCount}
            </p>
            <p className="text-xs text-slate-400 mt-1">belum dijawab</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#0d1627] p-5">
            <p className="text-xs text-sky-300">Akurasi Mentah</p>
            <p className="font-mono-num mt-2 text-3xl font-bold text-white">
              {result.rawAccuracyPct}%
            </p>
            <p className="text-xs text-slate-400 mt-1">bukan skor akhir IRT</p>
          </div>
        </section>

        {/* Breakdown by Stimulus Group */}
        <section className="rounded-2xl border border-slate-800 bg-[#0d1627] p-6">
          <h2 className="font-display text-lg font-bold text-white">
            Performa per Kelompok Stimulus
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {result.groupBreakdown.map((g) => (
              <div
                key={g.groupId}
                className="rounded-xl border border-slate-800/90 bg-slate-950/50 p-4"
              >
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span className="font-semibold text-slate-100">{g.label}</span>
                  <span className="font-mono-num text-xs text-slate-300">
                    {g.correct}/{g.total} benar ({g.accuracyPct}%)
                  </span>
                </div>
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-400 to-teal-300 transition-all duration-500"
                    style={{ width: `${g.accuracyPct}%` }}
                  />
                </div>
                <p className="mt-2 font-mono-num text-[11px] text-slate-400">
                  Benar {g.correct} · Salah {g.wrong} · Kosong {g.blank}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Question-by-Question Review Table */}
        <section className="rounded-2xl border border-slate-800 bg-[#0d1627] p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-white">
              Rincian Jawaban &amp; Akses Pembahasan
            </h2>
            <p className="text-xs text-slate-400">
              Klik nomor soal untuk membuka wacana asli dan pembahasan dua pendekatan.
            </p>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[620px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800 text-xs text-slate-400">
                  <th className="py-3 pr-3 font-medium">No</th>
                  <th className="py-3 pr-3 font-medium">Topik</th>
                  <th className="py-3 pr-3 font-medium">Tingkat</th>
                  <th className="py-3 pr-3 font-medium">Jawaban Kamu</th>
                  <th className="py-3 pr-3 font-medium">Kunci</th>
                  <th className="py-3 pr-3 font-medium">Status</th>
                  <th className="py-3 text-right font-medium">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {result.itemResults.map((item) => (
                  <tr
                    key={item.id}
                    className="transition-colors hover:bg-slate-900/50"
                  >
                    <td className="py-3 pr-3 font-mono-num font-semibold text-slate-100">
                      {item.id}
                    </td>
                    <td className="py-3 pr-3 text-slate-300">{item.topic}</td>
                    <td className="py-3 pr-3 text-xs text-slate-400">
                      {item.difficultyLabel}
                    </td>
                    <td className="py-3 pr-3 font-mono-num text-slate-200">
                      {item.userAnswer || '—'}
                    </td>
                    <td className="py-3 pr-3 font-mono-num font-semibold text-emerald-300">
                      {item.correctAnswer}
                    </td>
                    <td className="py-3 pr-3 text-xs font-medium">
                      {item.status === 'correct' && (
                        <span className="inline-flex items-center gap-1 text-emerald-300">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Benar
                        </span>
                      )}
                      {item.status === 'wrong' && (
                        <span className="inline-flex items-center gap-1 text-rose-300">
                          <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          Salah
                        </span>
                      )}
                      {item.status === 'blank' && (
                        <span className="inline-flex items-center gap-1 text-slate-400">
                          <MinusCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          Kosong
                        </span>
                      )}
                    </td>
                    <td className="py-3 text-right">
                      <button
                        type="button"
                        onClick={() => onReviewQuestion(item.id)}
                        className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-sky-200 transition-colors hover:bg-sky-500/20 whitespace-nowrap shrink-0"
                      >
                        <ArrowLeft className="h-3 w-3 rotate-180" aria-hidden="true" />
                        Buka
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <footer className="border-t border-slate-800/80 pt-5 text-center text-xs font-medium tracking-wide text-slate-400">
          SNBT 2027 – BELAJAR CERDAS, BERLATIH TUNTAS, LOLOS KAMPUS IMPIAN!
        </footer>
      </main>
    </div>
  );
}
