import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Home,
  Maximize2,
  Minimize2,
  RotateCcw,
  Send,
  Trophy,
  XCircle,
} from 'lucide-react';
import { STIMULUS_GROUPS, STIMULUS_GROUP_MAP } from '../data/stimulusGroups';
import { NarratorStatus, NarratorTarget } from '../hooks/useSpeechNarrator';
import { AnswerMap, QuestionItem } from '../types/quiz';
import { formatTimerMMSS, isAnswerCorrect, normalizeAnswer } from '../utils/scoring';
import { questionToSpeechText } from '../utils/tts';
import { ExplanationPanel } from './ExplanationPanel';
import { NarratorBar } from './NarratorBar';
import { RichText } from './RichText';
import { StimulusPanel } from './StimulusPanel';

interface QuizWorkspaceProps {
  mode: 'practice' | 'tryout';
  questions: QuestionItem[];
  currentQuestion: QuestionItem;
  answers: AnswerMap;
  revealedMap: Record<number, boolean>;
  markedMap: Record<number, boolean>;
  tryoutRemainingSec: number;
  tryoutSubmitted: boolean;
  isFullscreen: boolean;
  narratorSupported: boolean;
  narratorStatus: NarratorStatus;
  activeTarget: NarratorTarget;
  detectedLang: 'id-ID' | 'en-US';
  ttsRate: number;
  onSelectQuestion: (id: number) => void;
  onAnswerChange: (questionId: number, value: string) => void;
  onToggleReveal: (questionId: number) => void;
  onToggleMark: (questionId: number) => void;
  onGoHome: () => void;
  onOpenResults: () => void;
  onRequestFinishTryout: () => void;
  onOpenResetModal: () => void;
  onToggleFullscreen: () => void;
  onSpeak: (text: string, target: Exclude<NarratorTarget, null>) => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  onRateChange: (rate: number) => void;
}

export function QuizWorkspace({
  mode,
  questions,
  currentQuestion,
  answers,
  revealedMap,
  markedMap,
  tryoutRemainingSec,
  tryoutSubmitted,
  isFullscreen,
  narratorSupported,
  narratorStatus,
  activeTarget,
  detectedLang,
  ttsRate,
  onSelectQuestion,
  onAnswerChange,
  onToggleReveal,
  onToggleMark,
  onGoHome,
  onOpenResults,
  onRequestFinishTryout,
  onOpenResetModal,
  onToggleFullscreen,
  onSpeak,
  onPause,
  onResume,
  onStop,
  onRateChange,
}: QuizWorkspaceProps) {
  const group = STIMULUS_GROUP_MAP.get(currentQuestion.groupId) ?? STIMULUS_GROUPS[0];
  const answeredSet = new Set(
    questions
      .filter((q) => normalizeAnswer(answers[q.id], q.type).length > 0)
      .map((q) => q.id)
  );
  const answeredCount = answeredSet.size;
  const userAnswer = answers[currentQuestion.id] ?? '';
  const hasAnsweredCurrent = normalizeAnswer(userAnswer, currentQuestion.type).length > 0;
  const isCurrentCorrect = isAnswerCorrect(currentQuestion, userAnswer);
  const isRevealed = Boolean(revealedMap[currentQuestion.id]);
  const isMarked = Boolean(markedMap[currentQuestion.id]);
  const isTryoutLocked = mode === 'tryout' && !tryoutSubmitted;
  const showPracticeFeedback = mode === 'practice' && hasAnsweredCurrent;
  const isLowTime = mode === 'tryout' && !tryoutSubmitted && tryoutRemainingSec <= 300;

  const currentIndex = questions.findIndex((q) => q.id === currentQuestion.id);
  const prevQuestion = currentIndex > 0 ? questions[currentIndex - 1] : null;
  const nextQuestion =
    currentIndex < questions.length - 1 ? questions[currentIndex + 1] : null;

  return (
    <div className="flex min-h-dvh flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-[#070d19]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-sky-500/50 hover:text-white whitespace-nowrap shrink-0"
              aria-label="Kembali ke halaman pembuka"
            >
              <Home className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
              <span className="hidden sm:inline">Cover</span>
            </button>

            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold text-white">
                PBM GACOR MISTER JONAS 1
              </p>
              <p className="truncate text-[11px] text-slate-400">
                {mode === 'tryout' ? 'Simulasi Try Out SNBT 2027' : 'Mode Latihan SNBT 2027'} ·{' '}
                <span className="font-mono-num">{answeredCount}/20</span> terjawab
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {mode === 'tryout' && !tryoutSubmitted && (
              <div
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono-num text-xs font-bold whitespace-nowrap shrink-0 ${
                  isLowTime
                    ? 'border-rose-500/60 bg-rose-500/15 text-rose-200'
                    : 'border-amber-400/40 bg-amber-500/10 text-amber-200'
                }`}
                aria-label="Sisa waktu Try Out"
              >
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {formatTimerMMSS(tryoutRemainingSec)}
              </div>
            )}

            {mode === 'practice' && (
              <button
                type="button"
                onClick={onOpenResults}
                aria-label="Buka evaluasi skor IRT"
                title="Evaluasi IRT"
                className="inline-flex items-center gap-1.5 rounded-lg border border-teal-500/40 bg-teal-500/10 px-2.5 py-1.5 text-xs font-semibold text-teal-200 transition-colors hover:bg-teal-500/20 whitespace-nowrap shrink-0"
              >
                <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden md:inline">Evaluasi IRT</span>
              </button>
            )}

            {mode === 'tryout' && (
              <button
                type="button"
                onClick={tryoutSubmitted ? onOpenResults : onRequestFinishTryout}
                aria-label={tryoutSubmitted ? 'Lihat skor Try Out' : 'Akhiri Try Out dan lihat skor'}
                title={tryoutSubmitted ? 'Lihat skor' : 'Selesai Try Out'}
                className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-amber-400 to-sky-400 px-3 py-1.5 text-xs font-bold text-slate-950 transition-all hover:brightness-110 whitespace-nowrap shrink-0"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">
                  {tryoutSubmitted ? 'Lihat Skor' : 'Selesai'}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenResetModal}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-700/80 bg-slate-900/70 p-1.5 text-slate-300 transition-colors hover:border-rose-500/50 hover:text-rose-200 sm:px-2.5 whitespace-nowrap shrink-0"
              aria-label="Reset progres"
              title="Reset progres"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden lg:inline text-xs font-medium">Reset</span>
            </button>

            <button
              type="button"
              onClick={onToggleFullscreen}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-700/80 bg-slate-900/70 p-1.5 text-slate-300 transition-colors hover:border-sky-500/50 hover:text-white sm:px-2.5 whitespace-nowrap shrink-0"
              aria-label={isFullscreen ? 'Keluar fullscreen' : 'Mode fullscreen'}
              title={isFullscreen ? 'Keluar fullscreen' : 'Mode fullscreen'}
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span className="hidden xl:inline text-xs font-medium">
                {isFullscreen ? 'Keluar' : 'Layar Penuh'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col gap-3.5 px-4 py-3.5 sm:px-6">
        {/* Unique Per-Slide Header Motivation */}
        <div
          className="rounded-xl border border-slate-800/80 bg-slate-900/50 px-4 py-2 text-center text-xs font-medium text-sky-100/90 sm:text-[13px]"
          data-testid="header-motivation"
        >
          “{currentQuestion.headerMotivation}”
        </div>

        {/* Stimulus Group Tabs + Compact Question Navigator */}
        <div className="flex flex-col gap-2.5 rounded-2xl border border-slate-800/80 bg-[#0b1323]/90 p-3">
          <div className="flex flex-wrap items-center gap-1.5" aria-label="Kelompok stimulus">
            {STIMULUS_GROUPS.map((g) => {
              const active = g.id === group.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => onSelectQuestion(g.questionIds[0])}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-sky-500 text-slate-950'
                      : 'bg-slate-800/75 text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  {g.code}
                </button>
              );
            })}
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5"
            aria-label="Navigasi nomor soal 1 sampai 20"
          >
            {questions.map((q) => {
              const isActive = q.id === currentQuestion.id;
              const isAns = answeredSet.has(q.id);
              const isFlg = Boolean(markedMap[q.id]);
              const isRight = isAnswerCorrect(q, answers[q.id]);

              let btnClass =
                'border-slate-700/80 bg-slate-900/80 text-slate-300 hover:border-slate-500';
              if (isActive) {
                btnClass =
                  'border-sky-300 bg-sky-500 text-slate-950 ring-2 ring-sky-400/35';
              } else if (isFlg) {
                btnClass =
                  'border-amber-400/70 bg-amber-500/20 text-amber-200 hover:bg-amber-500/30';
              } else if (mode === 'practice' && isAns) {
                btnClass = isRight
                  ? 'border-emerald-500/60 bg-emerald-500/20 text-emerald-200'
                  : 'border-rose-500/60 bg-rose-500/20 text-rose-200';
              } else if (isAns) {
                btnClass =
                  'border-sky-500/60 bg-sky-500/20 text-sky-200 hover:bg-sky-500/30';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => onSelectQuestion(q.id)}
                  aria-label={`Buka soal nomor ${q.id}${isAns ? ', sudah dijawab' : ', belum dijawab'}${isFlg ? ', ditandai' : ''}`}
                  aria-current={isActive ? 'step' : undefined}
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border font-mono-num text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-sky-300 shrink-0 ${btnClass}`}
                >
                  {q.id}
                </button>
              );
            })}
          </div>
        </div>

        {/* Two-Zone Split Workspace: Stimulus (Left, sticky on desktop) | Question (Right) */}
        <div className="grid items-start gap-6 lg:grid-cols-12">
          <div className="lg:sticky lg:top-[5.25rem] lg:col-span-6">
            <StimulusPanel
              group={group}
              currentQuestionId={currentQuestion.id}
              answeredSet={answeredSet}
              onSelectQuestionInGroup={onSelectQuestion}
              narratorSupported={narratorSupported}
              narratorStatus={narratorStatus}
              activeTarget={activeTarget}
              detectedLang={detectedLang}
              ttsRate={ttsRate}
              onSpeak={onSpeak}
              onPause={onPause}
              onResume={onResume}
              onStop={onStop}
              onRateChange={onRateChange}
            />
          </div>

          <div className="space-y-5 lg:col-span-6">
            <section
              className={`energy-frame energy-frame-${group.theme}`}
              aria-label={`Soal nomor ${currentQuestion.id}`}
            >
              <div className="energy-frame-inner flex flex-col gap-5 p-5 sm:p-6">
                {/* Question Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800/90 pb-4">
                  <div className="space-y-1">
                    <p className="font-mono-num text-xs font-semibold text-sky-300">
                      SOAL NOMOR {currentQuestion.id} / 20 · Hal. {currentQuestion.sourcePage}
                    </p>
                    <h1 className="font-display text-lg font-bold text-white">
                      {currentQuestion.topic}
                    </h1>
                    <p className="text-xs text-slate-400">
                      {currentQuestion.type === 'short_answer'
                        ? 'Isian Singkat Angka'
                        : 'Pilihan Ganda (A–E)'}{' '}
                      · Tingkat {currentQuestion.irt.difficultyLabel}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleMark(currentQuestion.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      isMarked
                        ? 'border-amber-400/70 bg-amber-500/20 text-amber-200'
                        : 'border-slate-700 bg-slate-900/70 text-slate-300 hover:border-amber-400/50 hover:text-amber-200'
                    }`}
                  >
                    {mode === 'tryout' ? (
                      <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {mode === 'tryout'
                      ? isMarked
                        ? 'Ragu-ragu'
                        : 'Tandai Ragu'
                      : isMarked
                        ? 'Tersimpan'
                        : 'Tandai'}
                  </button>
                </div>

                {/* TTS Narrator for Question + Options */}
                <NarratorBar
                  supported={narratorSupported}
                  status={narratorStatus}
                  activeTarget={activeTarget}
                  thisTarget="question"
                  detectedLang={detectedLang}
                  rate={ttsRate}
                  label="Narator Soal & Opsi"
                  onPlay={() => onSpeak(questionToSpeechText(currentQuestion), 'question')}
                  onPause={onPause}
                  onResume={onResume}
                  onStop={onStop}
                  onRateChange={onRateChange}
                />

                {/* Question Text (verbatim from PDF) */}
                <div className="space-y-3 text-[15.5px] leading-[1.72] text-slate-100">
                  {currentQuestion.promptIntroRuns && (
                    <p>
                      <RichText runs={currentQuestion.promptIntroRuns} />
                    </p>
                  )}
                  {currentQuestion.promptQuoteRuns && (
                    <p className="rounded-xl border border-slate-700/80 bg-slate-900/75 px-4 py-3 text-sky-100">
                      <RichText runs={currentQuestion.promptQuoteRuns} />
                    </p>
                  )}
                  <p className="font-medium text-white">
                    <RichText runs={currentQuestion.promptRuns} />
                  </p>
                </div>

                {/* Interactive Answer Choices or Numeric Input */}
                {currentQuestion.type === 'multiple_choice' && currentQuestion.options ? (
                  <div className="space-y-2.5" role="radiogroup" aria-label="Pilihan jawaban">
                    {currentQuestion.options.map((opt) => {
                      const selected =
                        normalizeAnswer(userAnswer, 'multiple_choice') === opt.key;
                      const isCorrectOpt = opt.key === currentQuestion.correctAnswer;

                      let stateClasses =
                        'border-slate-700/80 bg-slate-900/55 text-slate-200 hover:border-sky-400/60 hover:bg-slate-800/80';
                      let badgeClasses = 'bg-slate-800 text-slate-300';

                      if (showPracticeFeedback) {
                        if (selected && isCorrectOpt) {
                          stateClasses =
                            'border-emerald-400/80 bg-emerald-500/15 text-emerald-50';
                          badgeClasses = 'bg-emerald-400 text-slate-950';
                        } else if (selected && !isCorrectOpt) {
                          stateClasses =
                            'border-rose-400/80 bg-rose-500/15 text-rose-50';
                          badgeClasses = 'bg-rose-400 text-slate-950';
                        } else if (isRevealed && isCorrectOpt) {
                          stateClasses =
                            'border-emerald-500/60 bg-emerald-500/10 text-emerald-100';
                          badgeClasses = 'bg-emerald-500/30 text-emerald-100';
                        }
                      } else if (selected) {
                        stateClasses =
                          'border-sky-400 bg-sky-500/16 text-white ring-1 ring-sky-400/40';
                        badgeClasses = 'bg-sky-400 text-slate-950';
                      }

                      return (
                        <button
                          key={opt.key}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => onAnswerChange(currentQuestion.id, opt.key)}
                          className={`flex w-full items-start gap-3.5 rounded-xl border px-4 py-3 text-left text-[14.5px] leading-relaxed transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${stateClasses}`}
                        >
                          <span
                            className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono-num text-xs font-bold transition-colors ${badgeClasses}`}
                          >
                            {opt.key}
                          </span>
                          <span className="flex-1">
                            <RichText runs={opt.runs} />
                          </span>
                          {showPracticeFeedback && selected && isCorrectOpt && (
                            <CheckCircle2
                              className="mt-1 h-4 w-4 shrink-0 text-emerald-300"
                              aria-label="Benar"
                            />
                          )}
                          {showPracticeFeedback && selected && !isCorrectOpt && (
                            <XCircle
                              className="mt-1 h-4 w-4 shrink-0 text-rose-300"
                              aria-label="Salah"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="space-y-3 rounded-xl border border-slate-700/80 bg-slate-900/55 p-4">
                    <label
                      htmlFor={`short-answer-${currentQuestion.id}`}
                      className="block text-sm font-medium text-slate-200"
                    >
                      Masukkan nomor kalimat (angka):
                    </label>
                    <div className="flex flex-wrap items-center gap-3">
                      <input
                        id={`short-answer-${currentQuestion.id}`}
                        type="text"
                        inputMode="numeric"
                        maxLength={4}
                        placeholder="Contoh: 4"
                        value={userAnswer}
                        onChange={(e) => {
                          const numericOnly = e.target.value.replace(/[^0-9]/g, '');
                          onAnswerChange(currentQuestion.id, numericOnly);
                        }}
                        className="w-36 rounded-xl border border-slate-600 bg-slate-950 px-4 py-2.5 text-center font-mono-num text-xl font-bold text-white placeholder:text-sm placeholder:font-normal placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/30"
                      />
                      {currentQuestion.inputInstruction && (
                        <span className="text-xs italic text-slate-400">
                          {currentQuestion.inputInstruction}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Immediate Feedback Banner in Practice Mode */}
                {showPracticeFeedback && (
                  <div
                    className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium ${
                      isCurrentCorrect
                        ? 'border-emerald-500/40 bg-emerald-500/12 text-emerald-100'
                        : 'border-rose-500/40 bg-rose-500/12 text-rose-100'
                    }`}
                    role="status"
                  >
                    {isCurrentCorrect ? (
                      <>
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-emerald-300"
                          aria-hidden="true"
                        />
                        <span>Mantap! Jawabanmu tepat.</span>
                      </>
                    ) : (
                      <>
                        <XCircle
                          className="h-4 w-4 shrink-0 text-rose-300"
                          aria-hidden="true"
                        />
                        <span>
                          Belum tepat. Klik &ldquo;Buka Pembahasan&rdquo; untuk melihat
                          penjelasan lengkapnya.
                        </span>
                      </>
                    )}
                  </div>
                )}

                {/* On-demand Explanation Panel */}
                <ExplanationPanel
                  question={currentQuestion}
                  isOpen={isRevealed}
                  onToggle={() => onToggleReveal(currentQuestion.id)}
                  locked={isTryoutLocked}
                  narratorSupported={narratorSupported}
                  narratorStatus={narratorStatus}
                  activeTarget={activeTarget}
                  detectedLang={detectedLang}
                  ttsRate={ttsRate}
                  onSpeak={onSpeak}
                  onPause={onPause}
                  onResume={onResume}
                  onStop={onStop}
                  onRateChange={onRateChange}
                />

                {/* Prev / Next Controls */}
                <div className="flex items-center justify-between gap-3 border-t border-slate-800/90 pt-4">
                  <button
                    type="button"
                    disabled={!prevQuestion}
                    onClick={() => prevQuestion && onSelectQuestion(prevQuestion.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-sky-400/60 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    Sebelumnya
                  </button>

                  {nextQuestion ? (
                    <button
                      type="button"
                      onClick={() => onSelectQuestion(nextQuestion.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-bold text-slate-950 transition-colors hover:bg-sky-400 whitespace-nowrap shrink-0"
                    >
                      Berikutnya
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  ) : mode === 'tryout' && !tryoutSubmitted ? (
                    <button
                      type="button"
                      onClick={onRequestFinishTryout}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-sky-400 px-4 py-2.5 text-sm font-bold text-slate-950 transition-all hover:brightness-110 whitespace-nowrap shrink-0"
                    >
                      Akhiri Try Out
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={onOpenResults}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-teal-300 to-sky-400 px-4 py-2.5 text-sm font-bold text-slate-950 transition-all hover:brightness-110 whitespace-nowrap shrink-0"
                    >
                      Lihat Skor IRT
                      <Trophy className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Unique Per-Slide Footer Motivation + Brand Tagline */}
      <footer className="mt-auto border-t border-slate-800/80 bg-[#060b16] px-4 py-4 text-center sm:px-6">
        <p
          className="text-xs font-medium text-teal-200/90 sm:text-sm"
          data-testid="footer-motivation"
        >
          “{currentQuestion.footerMotivation}”
        </p>
        <p className="mt-1.5 text-[11px] tracking-wide text-slate-500">
          SNBT 2027 – BELAJAR CERDAS, BERLATIH TUNTAS, LOLOS KAMPUS IMPIAN!
        </p>
      </footer>
    </div>
  );
}
