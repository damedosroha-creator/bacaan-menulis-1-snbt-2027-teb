export type QuestionType = 'multiple_choice' | 'short_answer';

export type EnergyTheme =
  | 'sapphire'
  | 'indigo'
  | 'teal'
  | 'amber'
  | 'emerald'
  | 'sky';

export interface TextSpan {
  text: string;
  italic?: boolean;
  bold?: boolean;
  superscript?: boolean;
  underline?: boolean;
}

export type StimulusBlock =
  | {
      type: 'paragraph';
      runs: TextSpan[];
    }
  | {
      type: 'numbered_list';
      items: { num: string; runs: TextSpan[] }[];
    };

export interface StimulusGroup {
  id: string;
  code: string;
  label: string;
  pdfInstruction: string;
  title?: string;
  source?: string;
  sourceNote?: string;
  theme: EnergyTheme;
  blocks: StimulusBlock[];
  questionIds: number[];
  pageRange: string;
}

export interface QuestionOption {
  key: 'A' | 'B' | 'C' | 'D' | 'E';
  runs: TextSpan[];
}

export interface ExplanationContent {
  formal: {
    ringkasanKonsep: string;
    analisisStimulus: string;
    alasanBenar: string;
    analisisOpsiSalah: string[];
    catatanSumber?: string;
  };
  caraCepat: {
    kataKunci: string[];
    langkahCepat: string[];
    trikEliminasi: string;
    jebakanSnbt: string;
  };
}

export interface IrtParameters {
  /** Discrimination parameter (a) in simulated 2PL IRT model */
  discrimination: number;
  /** Difficulty parameter (b) on logit scale (-3.0 to +3.0) */
  difficulty: number;
  difficultyLabel: 'Mudah' | 'Sedang' | 'Sukar';
}

export interface QuestionItem {
  id: number;
  groupId: string;
  type: QuestionType;
  topic: string;
  promptIntroRuns?: TextSpan[];
  promptQuoteRuns?: TextSpan[];
  promptRuns: TextSpan[];
  /** Optional hint shown under short answer input, copied verbatim from PDF */
  inputInstruction?: string;
  options?: QuestionOption[];
  correctAnswer: string;
  explanation: ExplanationContent;
  irt: IrtParameters;
  headerMotivation: string;
  footerMotivation: string;
  sourcePage: number;
}

export type AppMode = 'cover' | 'practice' | 'tryout' | 'results';

export type AnswerMap = Record<number, string>;

export interface StoredProgress {
  practiceAnswers: AnswerMap;
  practiceRevealed: Record<number, boolean>;
  practiceBookmarks: Record<number, boolean>;
  practiceCurrentId: number;
  tryoutAnswers: AnswerMap;
  tryoutFlags: Record<number, boolean>;
  tryoutCurrentId: number;
  tryoutRemainingSec: number;
  tryoutStartedAt: number | null;
  tryoutSubmitted: boolean;
  lastResultsMode: 'practice' | 'tryout' | null;
  ttsRate: number;
}

export interface GroupBreakdown {
  groupId: string;
  label: string;
  total: number;
  correct: number;
  wrong: number;
  blank: number;
  accuracyPct: number;
}

export interface IrtResultSummary {
  theta: number;
  standardError: number;
  score: number;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  blankCount: number;
  rawAccuracyPct: number;
  tierLabel: string;
  evaluationText: string;
  groupBreakdown: GroupBreakdown[];
  itemResults: {
    id: number;
    groupId: string;
    topic: string;
    userAnswer: string;
    correctAnswer: string;
    status: 'correct' | 'wrong' | 'blank';
    difficultyLabel: IrtParameters['difficultyLabel'];
    difficulty: number;
  }[];
}
