import { useState } from 'react';
import {
  BookMarked,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Info,
  Lightbulb,
  Zap,
} from 'lucide-react';
import { NarratorStatus, NarratorTarget } from '../hooks/useSpeechNarrator';
import { QuestionItem } from '../types/quiz';
import { explanationToSpeechText } from '../utils/tts';
import { NarratorBar } from './NarratorBar';

interface ExplanationPanelProps {
  question: QuestionItem;
  isOpen: boolean;
  onToggle: () => void;
  locked?: boolean;
  narratorSupported: boolean;
  narratorStatus: NarratorStatus;
  activeTarget: NarratorTarget;
  detectedLang: 'id-ID' | 'en-US';
  ttsRate: number;
  onSpeak: (text: string, target: Exclude<NarratorTarget, null>) => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  onRateChange: (rate: number) => void;
}

export function ExplanationPanel({
  question,
  isOpen,
  onToggle,
  locked = false,
  narratorSupported,
  narratorStatus,
  activeTarget,
  detectedLang,
  ttsRate,
  onSpeak,
  onPause,
  onResume,
  onStop,
  onRateChange,
}: ExplanationPanelProps) {
  const [activeTab, setActiveTab] = useState<'formal' | 'caraCepat'>('formal');

  if (locked) {
    return (
      <div className="rounded-xl border border-slate-800/90 bg-slate-900/45 px-4 py-3 text-xs text-slate-400">
        Pembahasan terkunci selama simulasi Try Out berlangsung dan akan terbuka otomatis setelah ujian selesai.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
          isOpen
            ? 'border-sky-500/45 bg-sky-500/12 text-sky-100 hover:bg-sky-500/18'
            : 'border-slate-700 bg-slate-800/65 text-slate-100 hover:border-sky-500/40 hover:bg-slate-800'
        }`}
      >
        <span className="inline-flex items-center gap-2">
          <Lightbulb className="h-4 w-4 text-amber-300" aria-hidden="true" />
          {isOpen ? 'Tutup Pembahasan' : 'Buka Pembahasan'}
        </span>
        {isOpen ? (
          <ChevronUp className="h-4 w-4 text-sky-300" aria-hidden="true" />
        ) : (
          <ChevronDown className="h-4 w-4 text-slate-400" aria-hidden="true" />
        )}
      </button>

      {isOpen && (
        <div className="animate-panel-in rounded-2xl border border-slate-700/80 bg-[#0b1323] p-4 sm:p-5">
          {/* Answer Key + Tabs */}
          <div className="flex flex-col gap-3 border-b border-slate-800 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span className="text-slate-300">Kunci Jawaban:</span>
              <span className="font-mono-num font-bold text-emerald-300">
                {question.type === 'short_answer'
                  ? `Nomor ${question.correctAnswer}`
                  : `Pilihan ${question.correctAnswer}`}
              </span>
            </div>

            <div
              className="inline-flex rounded-xl bg-slate-900 p-1"
              role="tablist"
              aria-label="Pendekatan pembahasan"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'formal'}
                onClick={() => setActiveTab('formal')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === 'formal'
                    ? 'bg-sky-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
                Pembahasan Formal
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'caraCepat'}
                onClick={() => setActiveTab('caraCepat')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === 'caraCepat'
                    ? 'bg-amber-400 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                Pembahasan Cara Cepat
              </button>
            </div>
          </div>

          <div className="mt-3">
            <NarratorBar
              supported={narratorSupported}
              status={narratorStatus}
              activeTarget={activeTarget}
              thisTarget="explanation"
              detectedLang={detectedLang}
              rate={ttsRate}
              label="Narator Pembahasan"
              onPlay={() =>
                onSpeak(explanationToSpeechText(question, activeTab), 'explanation')
              }
              onPause={onPause}
              onResume={onResume}
              onStop={onStop}
              onRateChange={onRateChange}
            />
          </div>

          {activeTab === 'formal' ? (
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-200">
              <div>
                <h3 className="text-xs font-semibold text-sky-300">
                  Konsep Utama
                </h3>
                <p className="mt-1 font-medium text-slate-100">
                  {question.explanation.formal.ringkasanKonsep}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-sky-300">
                  Analisis Stimulus
                </h3>
                <p className="mt-1 text-slate-300">
                  {question.explanation.formal.analisisStimulus}
                </p>
              </div>

              <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/8 p-3.5">
                <h3 className="text-xs font-semibold text-emerald-300">
                  Alasan Jawaban Benar
                </h3>
                <p className="mt-1 text-slate-100">
                  {question.explanation.formal.alasanBenar}
                </p>
              </div>

              {question.explanation.formal.analisisOpsiSalah.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold text-slate-300">
                    Evaluasi Pilihan Lain
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-slate-300">
                    {question.explanation.formal.analisisOpsiSalah.map((item, i) => (
                      <li
                        key={i}
                        className="rounded-lg bg-slate-900/60 px-3 py-2 text-[13px]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {question.explanation.formal.catatanSumber && (
                <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/8 p-3 text-xs leading-relaxed text-amber-100">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
                    aria-hidden="true"
                  />
                  <span>{question.explanation.formal.catatanSumber}</span>
                </div>
              )}
            </div>
          ) : (
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-200">
              <div>
                <h3 className="text-xs font-semibold text-amber-300">
                  Kata Kunci yang Wajib Disorot
                </h3>
                <div className="mt-2 flex flex-wrap gap-2 text-xs text-amber-100">
                  {question.explanation.caraCepat.kataKunci.map((kw, i) => (
                    <span
                      key={i}
                      className="rounded-md bg-amber-500/12 px-2.5 py-1 font-medium"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-amber-300">
                  Langkah Menjawab Cepat
                </h3>
                <ol className="mt-2 space-y-2">
                  {question.explanation.caraCepat.langkahCepat.map((step, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 rounded-lg bg-slate-900/65 px-3 py-2 text-[13px] text-slate-200"
                    >
                      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-amber-400/20 font-mono-num text-[11px] font-bold text-amber-200">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-sky-500/25 bg-sky-500/8 p-3.5">
                  <h3 className="text-xs font-semibold text-sky-300">
                    Trik Eliminasi
                  </h3>
                  <p className="mt-1 text-[13px] text-slate-200">
                    {question.explanation.caraCepat.trikEliminasi}
                  </p>
                </div>
                <div className="rounded-xl border border-rose-500/25 bg-rose-500/8 p-3.5">
                  <h3 className="text-xs font-semibold text-rose-300">
                    Waspada Jebakan SNBT
                  </h3>
                  <p className="mt-1 text-[13px] text-slate-200">
                    {question.explanation.caraCepat.jebakanSnbt}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
