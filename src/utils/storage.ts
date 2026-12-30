import { PDF_META } from '../data/stimulusGroups';
import { StoredProgress } from '../types/quiz';

export const STORAGE_KEY = 'pbm_gacor_mr_jonas_1_snbt2027_v1';

export function createInitialProgress(): StoredProgress {
  return {
    practiceAnswers: {},
    practiceRevealed: {},
    practiceBookmarks: {},
    practiceCurrentId: 1,
    tryoutAnswers: {},
    tryoutFlags: {},
    tryoutCurrentId: 1,
    tryoutRemainingSec: PDF_META.durationSeconds,
    tryoutStartedAt: null,
    tryoutSubmitted: false,
    lastResultsMode: null,
    ttsRate: 1,
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function safeQuestionId(value: unknown, fallback = 1): number {
  if (typeof value !== 'number' || !Number.isInteger(value)) return fallback;
  return value >= 1 && value <= PDF_META.totalQuestions ? value : fallback;
}

function safeStringMap(value: unknown): Record<number, string> {
  if (!isRecord(value)) return {};
  const result: Record<number, string> = {};
  for (const [k, v] of Object.entries(value)) {
    const id = Number(k);
    if (Number.isInteger(id) && typeof v === 'string') {
      result[id] = v;
    }
  }
  return result;
}

function safeBoolMap(value: unknown): Record<number, boolean> {
  if (!isRecord(value)) return {};
  const result: Record<number, boolean> = {};
  for (const [k, v] of Object.entries(value)) {
    const id = Number(k);
    if (Number.isInteger(id) && typeof v === 'boolean') {
      result[id] = v;
    }
  }
  return result;
}

export function loadStoredProgress(): StoredProgress {
  const fallback = createInitialProgress();
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) return fallback;

    const lastResultsMode =
      parsed.lastResultsMode === 'practice' || parsed.lastResultsMode === 'tryout'
        ? parsed.lastResultsMode
        : null;

    return {
      practiceAnswers: safeStringMap(parsed.practiceAnswers),
      practiceRevealed: safeBoolMap(parsed.practiceRevealed),
      practiceBookmarks: safeBoolMap(parsed.practiceBookmarks),
      practiceCurrentId: safeQuestionId(parsed.practiceCurrentId, 1),
      tryoutAnswers: safeStringMap(parsed.tryoutAnswers),
      tryoutFlags: safeBoolMap(parsed.tryoutFlags),
      tryoutCurrentId: safeQuestionId(parsed.tryoutCurrentId, 1),
      tryoutRemainingSec:
        typeof parsed.tryoutRemainingSec === 'number' &&
        Number.isFinite(parsed.tryoutRemainingSec) &&
        parsed.tryoutRemainingSec >= 0 &&
        parsed.tryoutRemainingSec <= PDF_META.durationSeconds
          ? Math.floor(parsed.tryoutRemainingSec)
          : PDF_META.durationSeconds,
      tryoutStartedAt:
        typeof parsed.tryoutStartedAt === 'number' &&
        Number.isFinite(parsed.tryoutStartedAt)
          ? parsed.tryoutStartedAt
          : null,
      tryoutSubmitted: Boolean(parsed.tryoutSubmitted),
      lastResultsMode,
      ttsRate:
        typeof parsed.ttsRate === 'number' &&
        Number.isFinite(parsed.ttsRate) &&
        parsed.ttsRate >= 0.5 &&
        parsed.ttsRate <= 2
          ? parsed.ttsRate
          : 1,
    };
  } catch {
    return fallback;
  }
}

export function saveStoredProgress(progress: StoredProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearStoredProgress(): StoredProgress {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors gracefully
    }
  }
  return createInitialProgress();
}
