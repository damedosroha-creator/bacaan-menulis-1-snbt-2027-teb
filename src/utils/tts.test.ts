import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS } from '../data/questions';
import { STIMULUS_GROUPS } from '../data/stimulusGroups';
import { detectLanguage, sanitizeSpeechText, stimulusToSpeechText } from './tts';

test('detectLanguage selects id-ID for Indonesian texts and en-US for English texts', () => {
  assert.equal(
    detectLanguage(
      'Keterlibatan ayah dalam pengasuhan akan membawa manfaat besar bagi perkembangan anak.'
    ),
    'id-ID'
  );
  assert.equal(
    detectLanguage(
      'The relationship between reading comprehension and critical thinking is essential for academic success.'
    ),
    'en-US'
  );
});

test('sanitizeSpeechText removes raw symbols, URLs, and brackets cleanly', () => {
  const cleaned = sanitizeSpeechText(
    'Lihat [...] pada tahun 1924--1925 https://example.com kalimat (3)!'
  );
  assert.ok(!cleaned.includes('https://'));
  assert.ok(!cleaned.includes('['));
  assert.ok(!cleaned.includes('--'));
  assert.ok(cleaned.includes('bagian kosong'));
  assert.ok(cleaned.includes('sampai'));
  assert.ok(cleaned.includes('nomor 3'));
});

test('stimulusToSpeechText omits superscript markers and outputs smooth Indonesian text', () => {
  const speech = stimulusToSpeechText(STIMULUS_GROUPS[0]);
  assert.ok(speech.startsWith('Teks 1.'));
  assert.ok(speech.includes('Keterlibatan ayah dalam pengasuhan'));
  assert.ok(!speech.includes('1 Keterlibatan'));
  assert.equal(detectLanguage(speech), 'id-ID');
  assert.ok(QUESTIONS.length === 20);
});
