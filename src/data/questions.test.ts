import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS } from './questions';
import { PDF_META, STIMULUS_GROUPS } from './stimulusGroups';

test('PDF fidelity: exact 20 questions ordered 1..20 with matching types', () => {
  assert.equal(QUESTIONS.length, PDF_META.totalQuestions);
  assert.equal(QUESTIONS.length, 20);

  QUESTIONS.forEach((q, idx) => {
    assert.equal(q.id, idx + 1, `Question at index ${idx} must have id ${idx + 1}`);
  });

  const mcCount = QUESTIONS.filter((q) => q.type === 'multiple_choice').length;
  const shortCount = QUESTIONS.filter((q) => q.type === 'short_answer').length;
  assert.equal(mcCount, 18);
  assert.equal(shortCount, 2);

  // Confirm exact short answer question numbers match PDF pages 18 & 20
  const shortIds = QUESTIONS.filter((q) => q.type === 'short_answer').map((q) => q.id);
  assert.deepEqual(shortIds, [10, 18]);

  // Every multiple choice item has options A-E
  QUESTIONS.filter((q) => q.type === 'multiple_choice').forEach((q) => {
    assert.deepEqual(
      q.options?.map((o) => o.key),
      ['A', 'B', 'C', 'D', 'E'],
      `Question ${q.id} must have options A-E`
    );
  });
});

test('every question belongs to a valid stimulus group with no orphan or duplicate IDs', () => {
  const assignedIds = STIMULUS_GROUPS.flatMap((g) => g.questionIds).sort((a, b) => a - b);
  assert.deepEqual(
    assignedIds,
    Array.from({ length: 20 }, (_, i) => i + 1)
  );
  const groupIds = new Set(STIMULUS_GROUPS.map((g) => g.id));
  for (const q of QUESTIONS) {
    assert.ok(groupIds.has(q.groupId), `Unknown groupId ${q.groupId} on Q${q.id}`);
  }
});

test('every question has both Formal & Cara Cepat explanations and unique motivation strings', () => {
  const headers = new Set<string>();
  const footers = new Set<string>();

  for (const q of QUESTIONS) {
    assert.ok(q.explanation.formal.analisisStimulus.length > 20);
    assert.ok(q.explanation.formal.alasanBenar.length > 20);
    assert.ok(q.explanation.caraCepat.langkahCepat.length >= 2);
    assert.ok(q.explanation.caraCepat.kataKunci.length >= 2);
    assert.ok(q.headerMotivation.trim().length > 10);
    assert.ok(q.footerMotivation.trim().length > 10);
    headers.add(q.headerMotivation);
    footers.add(q.footerMotivation);
  }

  assert.equal(headers.size, 20, 'Header motivation sentences must all be unique');
  assert.equal(footers.size, 20, 'Footer motivation sentences must all be unique');
});
