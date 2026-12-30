import { useCallback, useEffect, useMemo, useState } from 'react';
import { ConfirmModal } from './components/ConfirmModal';
import { CoverView } from './components/CoverView';
import { QuizWorkspace } from './components/QuizWorkspace';
import { ResultsView } from './components/ResultsView';
import { QUESTION_MAP, QUESTIONS } from './data/questions';
import { PDF_META, STIMULUS_GROUPS } from './data/stimulusGroups';
import { useFullscreen } from './hooks/useFullscreen';
import { useSpeechNarrator } from './hooks/useSpeechNarrator';
import { AppMode, StoredProgress } from './types/quiz';
import { evaluateSession, normalizeAnswer } from './utils/scoring';
import {
  clearStoredProgress,
  loadStoredProgress,
  saveStoredProgress,
} from './utils/storage';

export default function App() {
  const [progress, setProgress] = useState<StoredProgress>(() => loadStoredProgress());
  const [mode, setMode] = useState<AppMode>(() => {
    if (typeof window === 'undefined') return 'cover';
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') return 'practice';
    return 'cover';
  });
  const [showResetModal, setShowResetModal] = useState(false);
  const [showFinishModal, setShowFinishModal] = useState(false);

  const { isFullscreen, toggleFullscreen } = useFullscreen();
  const narrator = useSpeechNarrator(progress.ttsRate);
  const { stop: stopNarrator } = narrator;

  // Persist every progress mutation in localStorage
  useEffect(() => {
    saveStoredProgress(progress);
  }, [progress]);

  // Countdown timer during active Try Out (single stable 1-second interval)
  useEffect(() => {
    if (mode !== 'tryout' || progress.tryoutSubmitted) return;

    const timerId = window.setInterval(() => {
      setProgress((prev) => {
        if (prev.tryoutSubmitted) return prev;
        const nextSec = Math.max(0, prev.tryoutRemainingSec - 1);
        if (nextSec === 0) {
          return {
            ...prev,
            tryoutRemainingSec: 0,
            tryoutSubmitted: true,
            lastResultsMode: 'tryout',
          };
        }
        return {
          ...prev,
          tryoutRemainingSec: nextSec,
        };
      });
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [mode, progress.tryoutSubmitted]);

  // Automatically jump to results if timer expired while in tryout view
  useEffect(() => {
    if (mode === 'tryout' && progress.tryoutSubmitted && progress.tryoutRemainingSec === 0) {
      setMode('results');
    }
  }, [mode, progress.tryoutSubmitted, progress.tryoutRemainingSec]);

  const activeModeForAnswers = mode === 'tryout' ? 'tryout' : 'practice';
  const currentId =
    activeModeForAnswers === 'tryout'
      ? progress.tryoutCurrentId
      : progress.practiceCurrentId;
  const currentQuestion = QUESTION_MAP.get(currentId) ?? QUESTIONS[0];

  const practiceAnsweredCount = useMemo(
    () =>
      QUESTIONS.filter(
        (q) => normalizeAnswer(progress.practiceAnswers[q.id], q.type).length > 0
      ).length,
    [progress.practiceAnswers]
  );

  const tryoutAnsweredCount = useMemo(
    () =>
      QUESTIONS.filter(
        (q) => normalizeAnswer(progress.tryoutAnswers[q.id], q.type).length > 0
      ).length,
    [progress.tryoutAnswers]
  );

  const tryoutFlaggedCount = useMemo(
    () => Object.values(progress.tryoutFlags).filter(Boolean).length,
    [progress.tryoutFlags]
  );

  const resultsMode = progress.lastResultsMode ?? 'practice';
  const resultsSummary = useMemo(() => {
    const answers =
      resultsMode === 'tryout' ? progress.tryoutAnswers : progress.practiceAnswers;
    return evaluateSession(QUESTIONS, STIMULUS_GROUPS, answers);
  }, [resultsMode, progress.practiceAnswers, progress.tryoutAnswers]);

  const handleSelectQuestion = useCallback(
    (id: number) => {
      stopNarrator();
      setProgress((prev) =>
        activeModeForAnswers === 'tryout'
          ? { ...prev, tryoutCurrentId: id }
          : { ...prev, practiceCurrentId: id }
      );
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeModeForAnswers, stopNarrator]
  );

  const handleAnswerChange = useCallback(
    (questionId: number, value: string) => {
      setProgress((prev) => {
        if (activeModeForAnswers === 'tryout') {
          if (prev.tryoutSubmitted) return prev;
          return {
            ...prev,
            tryoutAnswers: { ...prev.tryoutAnswers, [questionId]: value },
          };
        }
        return {
          ...prev,
          practiceAnswers: { ...prev.practiceAnswers, [questionId]: value },
        };
      });
    },
    [activeModeForAnswers]
  );

  const handleToggleReveal = useCallback(
    (questionId: number) => {
      stopNarrator();
      setProgress((prev) => ({
        ...prev,
        practiceRevealed: {
          ...prev.practiceRevealed,
          [questionId]: !prev.practiceRevealed[questionId],
        },
      }));
    },
    [stopNarrator]
  );

  const handleToggleMark = useCallback(
    (questionId: number) => {
      setProgress((prev) =>
        activeModeForAnswers === 'tryout'
          ? {
              ...prev,
              tryoutFlags: {
                ...prev.tryoutFlags,
                [questionId]: !prev.tryoutFlags[questionId],
              },
            }
          : {
              ...prev,
              practiceBookmarks: {
                ...prev.practiceBookmarks,
                [questionId]: !prev.practiceBookmarks[questionId],
              },
            }
      );
    },
    [activeModeForAnswers]
  );

  const handleStartPractice = useCallback(() => {
    stopNarrator();
    setMode('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [stopNarrator]);

  const handleStartTryout = useCallback(() => {
    stopNarrator();
    setProgress((prev) => {
      if (prev.tryoutSubmitted) {
        return {
          ...prev,
          tryoutAnswers: {},
          tryoutFlags: {},
          tryoutCurrentId: 1,
          tryoutRemainingSec: PDF_META.durationSeconds,
          tryoutStartedAt: Date.now(),
          tryoutSubmitted: false,
        };
      }
      return {
        ...prev,
        tryoutStartedAt: prev.tryoutStartedAt ?? Date.now(),
      };
    });
    setMode('tryout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [stopNarrator]);

  const handleRetakeTryout = useCallback(() => {
    stopNarrator();
    setProgress((prev) => ({
      ...prev,
      tryoutAnswers: {},
      tryoutFlags: {},
      tryoutCurrentId: 1,
      tryoutRemainingSec: PDF_META.durationSeconds,
      tryoutStartedAt: Date.now(),
      tryoutSubmitted: false,
    }));
    setMode('tryout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [stopNarrator]);

  const handleConfirmFinishTryout = useCallback(() => {
    stopNarrator();
    setShowFinishModal(false);
    setProgress((prev) => ({
      ...prev,
      tryoutSubmitted: true,
      lastResultsMode: 'tryout',
    }));
    setMode('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [stopNarrator]);

  const handleOpenPracticeResults = useCallback(() => {
    stopNarrator();
    setProgress((prev) => ({ ...prev, lastResultsMode: 'practice' }));
    setMode('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [stopNarrator]);

  const handleReviewFromResults = useCallback(
    (questionId: number) => {
      stopNarrator();
      setProgress((prev) => ({
        ...prev,
        practiceCurrentId: questionId,
        practiceAnswers:
          resultsMode === 'tryout'
            ? { ...prev.practiceAnswers, ...prev.tryoutAnswers }
            : prev.practiceAnswers,
        practiceRevealed: { ...prev.practiceRevealed, [questionId]: true },
      }));
      setMode('practice');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [stopNarrator, resultsMode]
  );

  const handleConfirmReset = useCallback(() => {
    stopNarrator();
    setShowResetModal(false);
    setProgress(clearStoredProgress());
    setMode('cover');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [stopNarrator]);

  const handleGoHome = useCallback(() => {
    stopNarrator();
    setMode('cover');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [stopNarrator]);

  const handleRateChange = useCallback((rate: number) => {
    setProgress((prev) => ({ ...prev, ttsRate: rate }));
  }, []);

  return (
    <div className="min-h-dvh">
      {mode === 'cover' && (
        <CoverView
          practiceAnsweredCount={practiceAnsweredCount}
          tryoutAnsweredCount={tryoutAnsweredCount}
          tryoutSubmitted={progress.tryoutSubmitted}
          isFullscreen={isFullscreen}
          onStartPractice={handleStartPractice}
          onStartTryout={handleStartTryout}
          onToggleFullscreen={toggleFullscreen}
          onOpenResetModal={() => setShowResetModal(true)}
        />
      )}

      {(mode === 'practice' || mode === 'tryout') && (
        <QuizWorkspace
          mode={mode}
          questions={QUESTIONS}
          currentQuestion={currentQuestion}
          answers={
            mode === 'tryout' ? progress.tryoutAnswers : progress.practiceAnswers
          }
          revealedMap={progress.practiceRevealed}
          markedMap={
            mode === 'tryout' ? progress.tryoutFlags : progress.practiceBookmarks
          }
          tryoutRemainingSec={progress.tryoutRemainingSec}
          tryoutSubmitted={progress.tryoutSubmitted}
          isFullscreen={isFullscreen}
          narratorSupported={narrator.supported}
          narratorStatus={narrator.status}
          activeTarget={narrator.activeTarget}
          detectedLang={narrator.detectedLang}
          ttsRate={progress.ttsRate}
          onSelectQuestion={handleSelectQuestion}
          onAnswerChange={handleAnswerChange}
          onToggleReveal={handleToggleReveal}
          onToggleMark={handleToggleMark}
          onGoHome={handleGoHome}
          onOpenResults={
            mode === 'tryout'
              ? () => {
                  setProgress((prev) => ({ ...prev, lastResultsMode: 'tryout' }));
                  setMode('results');
                }
              : handleOpenPracticeResults
          }
          onRequestFinishTryout={() => setShowFinishModal(true)}
          onOpenResetModal={() => setShowResetModal(true)}
          onToggleFullscreen={toggleFullscreen}
          onSpeak={narrator.speak}
          onPause={narrator.pause}
          onResume={narrator.resume}
          onStop={narrator.stop}
          onRateChange={handleRateChange}
        />
      )}

      {mode === 'results' && (
        <ResultsView
          mode={resultsMode}
          result={resultsSummary}
          onReviewQuestion={handleReviewFromResults}
          onRetakeTryout={handleRetakeTryout}
          onGoPractice={() => handleReviewFromResults(1)}
          onGoHome={handleGoHome}
          onOpenResetModal={() => setShowResetModal(true)}
        />
      )}

      <ConfirmModal
        open={showResetModal}
        title="Reset Seluruh Progres?"
        description="Semua jawaban Latihan, riwayat Try Out, tanda ragu-ragu, dan pembahasan yang terbuka akan dihapus agar kamu dapat mengulang dari awal."
        confirmLabel="Ya, Reset Progres"
        cancelLabel="Batal"
        tone="danger"
        onConfirm={handleConfirmReset}
        onCancel={() => setShowResetModal(false)}
      />

      <ConfirmModal
        open={showFinishModal}
        title="Akhiri Simulasi Try Out?"
        description="Setelah diakhiri, seluruh jawabanmu akan dinilai menggunakan model IRT 2PL simulasi (200–800) dan pembahasan soal akan terbuka."
        details={[
          `Sudah dijawab: ${tryoutAnsweredCount} dari 20 soal`,
          `Belum dijawab: ${20 - tryoutAnsweredCount} soal`,
          `Ditandai ragu-ragu: ${tryoutFlaggedCount} soal`,
        ]}
        confirmLabel="Ya, Akhiri & Lihat Skor"
        cancelLabel="Kembali Mengerjakan"
        tone="primary"
        onConfirm={handleConfirmFinishTryout}
        onCancel={() => setShowFinishModal(false)}
      />
    </div>
  );
}
