import {
  AnswerMap,
  GroupBreakdown,
  IrtResultSummary,
  QuestionItem,
  StimulusGroup,
} from '../types/quiz';

/**
 * Normalizes student answers for exact grading.
 * For short_answer items, trims whitespace and strips optional non-numeric wrappers like "kalimat 3" or "3.".
 */
export function normalizeAnswer(raw: string | undefined, type: QuestionItem['type']): string {
  if (!raw) return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (type === 'short_answer') {
    const digits = trimmed.replace(/[^0-9]/g, '');
    return digits.length > 0 ? String(Number(digits)) : trimmed.toUpperCase();
  }
  return trimmed.toUpperCase();
}

export function isAnswerCorrect(question: QuestionItem, rawAnswer: string | undefined): boolean {
  const normalized = normalizeAnswer(rawAnswer, question.type);
  if (!normalized) return false;
  return normalized === normalizeAnswer(question.correctAnswer, question.type);
}

/**
 * 2-Parameter Logistic (2PL) probability of a correct response:
 * P(correct | theta) = 1 / (1 + exp(-D * a * (theta - b)))
 * Uses standard logistic metric D = 1.0.
 */
export function irtProbability2PL(
  theta: number,
  discrimination: number,
  difficulty: number
): number {
  const z = Math.max(-20, Math.min(20, discrimination * (theta - difficulty)));
  return 1 / (1 + Math.exp(-z));
}

/**
 * Estimates latent ability (theta) via Newton-Raphson Maximum A Posteriori (MAP)
 * with a standard normal prior N(0, 1) so extreme patterns (all wrong / all right)
 * converge stably without diverging to +/-infinity.
 */
export function estimateThetaMAP(
  questions: QuestionItem[],
  answers: AnswerMap
): { theta: number; standardError: number } {
  let theta = 0;
  const maxIterations = 25;
  const tolerance = 1e-5;

  for (let iter = 0; iter < maxIterations; iter += 1) {
    // Log prior N(0, 1): derivative = -theta, second derivative = -1
    let firstDeriv = -theta;
    let secondDeriv = -1;

    for (const q of questions) {
      const a = q.irt.discrimination;
      const b = q.irt.difficulty;
      const p = irtProbability2PL(theta, a, b);
      const u = isAnswerCorrect(q, answers[q.id]) ? 1 : 0;

      firstDeriv += a * (u - p);
      secondDeriv -= a * a * p * (1 - p);
    }

    const step = firstDeriv / secondDeriv;
    theta = Math.max(-3, Math.min(3, theta - step));

    if (Math.abs(step) < tolerance) {
      break;
    }
  }

  let fisherInfo = 1; // Prior precision
  for (const q of questions) {
    const a = q.irt.discrimination;
    const p = irtProbability2PL(theta, a, q.irt.difficulty);
    fisherInfo += a * a * p * (1 - p);
  }

  return {
    theta: Number(theta.toFixed(4)),
    standardError: Number((1 / Math.sqrt(fisherInfo)).toFixed(4)),
  };
}

/**
 * Linearly transforms latent ability theta into SNBT practice range [200, 800].
 * Anchor: theta = 0 -> 500; theta = +3 -> 800; theta = -3 -> 200.
 */
export function thetaToSnbtScore(theta: number): number {
  const scaled = 500 + 100 * theta;
  return Math.round(Math.max(200, Math.min(800, scaled)));
}

function getTierAndEvaluation(score: number, rawAccuracyPct: number): {
  tierLabel: string;
  evaluationText: string;
} {
  if (score >= 700) {
    return {
      tierLabel: 'Sangat Kuat',
      evaluationText:
        'Penguasaan literasi, kalimat efektif, EYD V, dan koherensi wacanamu sangat matang. Pertahankan konsistensi latihan berbatas waktu agar siap bersaing di prodi ketat pada SNBT 2027.',
    };
  }
  if (score >= 600) {
    return {
      tierLabel: 'Kuat & Kompetitif',
      evaluationText:
        'Kemampuan membedakan struktur kalimat baku dan menemukan gagasan utama sudah baik. Fokus perkuat soal berlabel Sukar seperti tanda koma, diksi formal, dan bentuk terikat.',
    };
  }
  if (score >= 500) {
    return {
      tierLabel: 'Menengah — Terus Berkembang',
      evaluationText:
        'Fondasi pemahaman bacaan sudah terbentuk dengan cukup stabil. Pelajari kembali Pembahasan Cara Cepat untuk memangkas kesalahan akibat jebakan konjungsi dan pleonasme.',
    };
  }
  if (rawAccuracyPct > 0) {
    return {
      tierLabel: 'Perlu Penguatan Dasar',
      evaluationText:
        'Masih ada ruang besar untuk naik skor secara cepat. Mulai ulang dengan Mode Latihan per kelompok teks, dengarkan narator untuk melatih kepekaan kalimat efektif, lalu ulangi simulasi Try Out.',
    };
  }
  return {
    tierLabel: 'Belum Terukur',
    evaluationText:
      'Belum ada jawaban benar yang tercatat pada sesi ini. Kerjakan seluruh soal secara bertahap dengan Mode Latihan terlebih dahulu agar pola soal PBM SNBT makin terasa akrab.',
  };
}

export function evaluateSession(
  questions: QuestionItem[],
  groups: StimulusGroup[],
  answers: AnswerMap
): IrtResultSummary {
  let correctCount = 0;
  let wrongCount = 0;
  let blankCount = 0;

  const itemResults = questions.map((q) => {
    const raw = answers[q.id];
    const normalized = normalizeAnswer(raw, q.type);
    let status: 'correct' | 'wrong' | 'blank' = 'blank';

    if (!normalized) {
      blankCount += 1;
    } else if (normalized === normalizeAnswer(q.correctAnswer, q.type)) {
      status = 'correct';
      correctCount += 1;
    } else {
      status = 'wrong';
      wrongCount += 1;
    }

    return {
      id: q.id,
      groupId: q.groupId,
      topic: q.topic,
      userAnswer: normalized,
      correctAnswer: q.correctAnswer,
      status,
      difficultyLabel: q.irt.difficultyLabel,
      difficulty: q.irt.difficulty,
    };
  });

  const totalQuestions = questions.length;
  const rawAccuracyPct =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  const { theta, standardError } = estimateThetaMAP(questions, answers);
  const score = thetaToSnbtScore(theta);
  const { tierLabel, evaluationText } = getTierAndEvaluation(score, rawAccuracyPct);

  const groupBreakdown: GroupBreakdown[] = groups.map((g) => {
    const items = itemResults.filter((r) => r.groupId === g.id);
    const total = items.length;
    const correct = items.filter((r) => r.status === 'correct').length;
    const wrong = items.filter((r) => r.status === 'wrong').length;
    const blank = items.filter((r) => r.status === 'blank').length;
    return {
      groupId: g.id,
      label: g.label,
      total,
      correct,
      wrong,
      blank,
      accuracyPct: total > 0 ? Math.round((correct / total) * 100) : 0,
    };
  });

  return {
    theta,
    standardError,
    score,
    totalQuestions,
    correctCount,
    wrongCount,
    blankCount,
    rawAccuracyPct,
    tierLabel,
    evaluationText,
    groupBreakdown,
    itemResults,
  };
}

export function formatTimerMMSS(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}
