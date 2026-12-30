import { BookOpen } from 'lucide-react';
import { NarratorStatus, NarratorTarget } from '../hooks/useSpeechNarrator';
import { StimulusGroup } from '../types/quiz';
import { stimulusToSpeechText } from '../utils/tts';
import { NarratorBar } from './NarratorBar';
import { RichText } from './RichText';

interface StimulusPanelProps {
  group: StimulusGroup;
  currentQuestionId: number;
  answeredSet: Set<number>;
  onSelectQuestionInGroup: (id: number) => void;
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

export function StimulusPanel({
  group,
  currentQuestionId,
  answeredSet,
  onSelectQuestionInGroup,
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
}: StimulusPanelProps) {
  return (
    <section
      className={`energy-frame energy-frame-${group.theme} energy-frame-slow`}
      aria-label={`Wacana stimulus ${group.label}`}
    >
      <div className="energy-frame-inner flex flex-col">
        {/* Stimulus Header */}
        <div className="flex flex-col gap-3 border-b border-slate-800/90 px-5 py-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-500/12 text-sky-300">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-base font-bold text-slate-100">
                  {group.title ?? group.code}
                </h2>
                <p className="text-xs text-slate-400">
                  {group.pageRange} · {group.questionIds.length} soal terkait
                </p>
              </div>
            </div>

            {group.questionIds.length > 1 && (
              <div
                className="flex flex-wrap items-center gap-1"
                role="tablist"
                aria-label={`Navigasi soal dalam ${group.code}`}
              >
                {group.questionIds.map((id) => {
                  const isActive = id === currentQuestionId;
                  const isAnswered = answeredSet.has(id);
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => onSelectQuestionInGroup(id)}
                      className={`inline-flex h-8 min-w-[2.1rem] items-center justify-center rounded-lg px-2 font-mono-num text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-sky-400 whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-sky-500 text-slate-950'
                          : isAnswered
                            ? 'bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25'
                            : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {id}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <p className="text-xs font-medium text-sky-200/90 underline decoration-sky-500/40 underline-offset-4">
            {group.pdfInstruction}
          </p>

          <NarratorBar
            supported={narratorSupported}
            status={narratorStatus}
            activeTarget={activeTarget}
            thisTarget="stimulus"
            detectedLang={detectedLang}
            rate={ttsRate}
            label="Narator Stimulus"
            onPlay={() => onSpeak(stimulusToSpeechText(group), 'stimulus')}
            onPause={onPause}
            onResume={onResume}
            onStop={onStop}
            onRateChange={onRateChange}
          />
        </div>

        {/* Exact PDF Passage Body */}
        <div className="stimulus-scroll max-h-[58vh] overflow-y-auto px-5 py-5 sm:px-6 lg:max-h-[calc(100vh-19rem)]">
          <article className="space-y-4 text-[15.5px] leading-[1.82] text-slate-100/95">
            {group.blocks.map((block, bIdx) => {
              if (block.type === 'paragraph') {
                return (
                  <p key={bIdx} className="text-pretty indent-6">
                    <RichText runs={block.runs} />
                  </p>
                );
              }
              return (
                <ol key={bIdx} className="space-y-3 pl-0">
                  {block.items.map((item) => (
                    <li
                      key={item.num}
                      className="flex items-start gap-3 rounded-xl border border-slate-800/80 bg-slate-900/45 px-4 py-3"
                    >
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-sky-500/15 font-mono-num text-xs font-semibold text-sky-300">
                        {item.num.replace('.', '')}
                      </span>
                      <span className="leading-relaxed">
                        <RichText runs={item.runs} />
                      </span>
                    </li>
                  ))}
                </ol>
              );
            })}
          </article>

          {group.source && (
            <p className="mt-5 text-right text-xs italic text-slate-400">
              {group.source}
            </p>
          )}

          {group.sourceNote && (
            <p className="mt-4 rounded-xl border border-slate-800 bg-slate-900/50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-400">
              {group.sourceNote}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
