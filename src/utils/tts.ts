import { QuestionItem, StimulusBlock, StimulusGroup, TextSpan } from '../types/quiz';

const ENGLISH_STOPWORDS = new Set([
  'the',
  'and',
  'of',
  'to',
  'in',
  'is',
  'are',
  'was',
  'were',
  'for',
  'with',
  'that',
  'this',
  'from',
  'which',
  'have',
  'has',
  'will',
  'would',
  'about',
  'their',
  'there',
  'been',
  'not',
  'but',
  'can',
  'should',
  'they',
  'who',
  'what',
  'when',
  'where',
  'why',
  'how',
]);

const INDONESIAN_STOPWORDS = new Set([
  'yang',
  'dan',
  'di',
  'ke',
  'dari',
  'pada',
  'untuk',
  'dengan',
  'dalam',
  'adalah',
  'bahwa',
  'atau',
  'tidak',
  'juga',
  'ini',
  'itu',
  'akan',
  'dapat',
  'karena',
  'oleh',
  'sebagai',
  'merupakan',
  'kalimat',
  'kata',
  'teks',
  'lebih',
  'sangat',
  'anak',
  'ayah',
  'menjadi',
  'tetapi',
]);

/**
 * Detects whether a text passage is predominantly English or Indonesian.
 * Defaults to 'id-ID' for Indonesian academic reading material.
 */
export function detectLanguage(text: string): 'id-ID' | 'en-US' {
  const words = text
    .toLowerCase()
    .replace(/[^a-z\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2);

  if (words.length === 0) return 'id-ID';

  let enHits = 0;
  let idHits = 0;

  for (const w of words) {
    if (ENGLISH_STOPWORDS.has(w)) enHits += 1;
    if (INDONESIAN_STOPWORDS.has(w)) idHits += 1;
  }

  return enHits >= 3 && enHits > idHits * 1.4 ? 'en-US' : 'id-ID';
}

/**
 * Cleans visual symbols, bracketed blanks, and formatting noise so Text-to-Speech
 * reads naturally without pronouncing awkward symbols.
 */
export function sanitizeSpeechText(text: string): string {
  return text
    .replace(/https?:\/\/\S+/gi, '')
    .replace(/\[\s*\.\.\.\s*\]/g, ' bagian kosong ')
    .replace(/\[\s*\]/g, ' titik titik ')
    .replace(/\.{3,}/g, ', ')
    .replace(/--+/g, ' sampai ')
    .replace(/→/g, ' menjadi ')
    .replace(/≠/g, ' tidak sama dengan ')
    .replace(/[*_`#>|]/g, '')
    .replace(/\(\s*(\d+)\s*\)/g, 'nomor $1')
    .replace(/\s+/g, ' ')
    .trim();
}

export function runsToSpeechText(runs: TextSpan[] | undefined): string {
  if (!runs || runs.length === 0) return '';
  const raw = runs
    .filter((r) => !r.superscript)
    .map((r) => r.text)
    .join('');
  return sanitizeSpeechText(raw);
}

export function stimulusToSpeechText(group: StimulusGroup): string {
  const parts: string[] = [];
  if (group.title) {
    parts.push(`${group.title}.`);
  }
  for (const block of group.blocks) {
    parts.push(blockToSpeechText(block));
  }
  return parts.filter(Boolean).join(' ');
}

function blockToSpeechText(block: StimulusBlock): string {
  if (block.type === 'paragraph') {
    return runsToSpeechText(block.runs);
  }
  return block.items
    .map((item) => `Nomor ${item.num.replace('.', '')}: ${runsToSpeechText(item.runs)}`)
    .join(' ');
}

export function questionToSpeechText(question: QuestionItem): string {
  const parts: string[] = [`Soal nomor ${question.id}.`];
  if (question.promptIntroRuns) {
    parts.push(runsToSpeechText(question.promptIntroRuns));
  }
  if (question.promptQuoteRuns) {
    parts.push(runsToSpeechText(question.promptQuoteRuns));
  }
  parts.push(runsToSpeechText(question.promptRuns));

  if (question.type === 'multiple_choice' && question.options) {
    for (const opt of question.options) {
      parts.push(`Pilihan ${opt.key}: ${runsToSpeechText(opt.runs)}`);
    }
  } else if (question.inputInstruction) {
    parts.push(sanitizeSpeechText(question.inputInstruction));
  }

  return parts.filter(Boolean).join(' ');
}

export function explanationToSpeechText(
  question: QuestionItem,
  tab: 'formal' | 'caraCepat'
): string {
  if (tab === 'formal') {
    const f = question.explanation.formal;
    return [
      `Pembahasan formal soal nomor ${question.id}.`,
      `Konsep: ${sanitizeSpeechText(f.ringkasanKonsep)}.`,
      `Analisis stimulus: ${sanitizeSpeechText(f.analisisStimulus)}`,
      `Alasan jawaban benar: ${sanitizeSpeechText(f.alasanBenar)}`,
    ].join(' ');
  }

  const c = question.explanation.caraCepat;
  return [
    `Pembahasan cara cepat soal nomor ${question.id}.`,
    `Kata kunci: ${sanitizeSpeechText(c.kataKunci.join(', '))}.`,
    `Langkah cepat: ${c.langkahCepat.map(sanitizeSpeechText).join('. ')}.`,
    `Trik eliminasi: ${sanitizeSpeechText(c.trikEliminasi)}`,
    `Jebakan SNBT: ${sanitizeSpeechText(c.jebakanSnbt)}`,
  ].join(' ');
}

export function pickPreferredVoice(
  voices: SpeechSynthesisVoice[],
  lang: 'id-ID' | 'en-US'
): SpeechSynthesisVoice | null {
  if (voices.length === 0) return null;
  const prefix = lang.slice(0, 2).toLowerCase();
  const exact = voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase());
  if (exact) return exact;
  const partial = voices.find((v) => v.lang.toLowerCase().startsWith(prefix));
  return partial ?? null;
}
