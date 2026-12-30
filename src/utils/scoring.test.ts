import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS } from '../data/questions';
import { STIMULUS_GROUPS } from '../data/stimulusGroups';
import {
  estimateThetaMAP,
  evaluateSession,
  formatTimerMMSS,
  isAnswerCorrect,
  normalizeAnswer,
  thetaToSnbtScore,
} from './scoring';

test('normalizeAnswer handles multiple choice and short answer formats', () => {
  assert.equal(normalizeAnswer(' b ', 'multiple_choice'), 'B');
  assert.equal(normalizeAnswer('3', 'short_answer'), '3');
  assert.equal(normalizeAnswer('kalimat (3)', 'short_answer'), '3');
  assert.equal(normalizeAnswer(' 06. ', 'short_answer'), '6');
  assert.equal(normalizeAnswer('   ', 'short_answer'), '');
});

test('isAnswerCorrect validates MC and short answer accurately', () => {
  const q1 = QUESTIONS.find((q) => q.id === 1)!;
  const q10 = QUESTIONS.find((q) => q.id === 10)!;
  assert.equal(isAnswerCorrect(q1, 'C'), true);
  assert.equal(isAnswerCorrect(q1, 'c'), true);
  assert.equal(isAnswerCorrect(q1, 'B'), false);
  assert.equal(isAnswerCorrect(q10, '3'), true);
  assert.equal(isAnswerCorrect(q10, '3.'), true);
  assert.equal(isAnswerCorrect(q10, '5'), false);
});

test('IRT 2PL MAP scoring stays bounded in [200, 800] and is strictly monotonic', () => {
  const emptyAnswers = {};
  const allWrong = Object.fromEntries(
    QUESTIONS.map((q) => [q.id, q.type === 'short_answer' ? '99' : q.correctAnswer === 'A' ? 'B' : 'A'])
  );
  const halfRight = Object.fromEntries(
    QUESTIONS.slice(0, 10).map((q) => [q.id, q.correctAnswer])
  );
  const allRight = Object.fromEntries(QUESTIONS.map((q) => [q.id, q.correctAnswer]));

  const evalEmpty = evaluateSession(QUESTIONS, STIMULUS_GROUPS, emptyAnswers);
  const evalWrong = evaluateSession(QUESTIONS, STIMULUS_GROUPS, allWrong);
  const evalHalf = evaluateSession(QUESTIONS, STIMULUS_GROUPS, halfRight);
  const evalPerfect = evaluateSession(QUESTIONS, STIMULUS_GROUPS, allRight);

  assert.ok(evalEmpty.score >= 200 && evalEmpty.score <= 800);
  assert.ok(evalWrong.score >= 200 && evalWrong.score <= 800);
  assert.ok(evalPerfect.score >= 200 && evalPerfect.score <= 800);
  assert.ok(evalPerfect.score > evalHalf.score);
  assert.ok(evalHalf.score > evalWrong.score);
  assert.equal(evalEmpty.blankCount, 20);
  assert.equal(evalWrong.wrongCount, 20);
  assert.equal(evalPerfect.correctCount, 20);
});

test('IRT rewards solving harder items more than equally numerous easy items', () => {
  const sortedByDiff = [...QUESTIONS].sort((a, b) => a.irt.difficulty - b.irt.difficulty);
  const fiveEasy = Object.fromEntries(sortedByDiff.slice(0, 5).map((q) => [q.id, q.correctAnswer]));
  const fiveHard = Object.fromEntries(sortedByDiff.slice(-5).map((q) => [q.id, q.correctAnswer]));

  const estEasy = estimateThetaMAP(QUESTIONS, fiveEasy);
  const estHard = estimateThetaMAP(QUESTIONS, fiveHard);

  assert.ok(
    estHard.theta > estEasy.theta,
    `Expected solving 5 hard items (${estHard.theta}) > 5 easy items (${estEasy.theta})`
  );
  assert.ok(thetaToSnbtScore(estHard.theta) > thetaToSnbtScore(estEasy.theta));
});

test('formatTimerMMSS formats countdown cleanly', () => {
  assert.equal(formatTimerMMSS(1500), '25:00');
  assert.equal(formatTimerMMSS(65), '01:05');
  assert.equal(formatTimerMMSS(-4), '00:00');
});
