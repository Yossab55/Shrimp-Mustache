export type Language = 'en' | 'ar';
export type Theme = 'light' | 'dark';

export interface LocalizedText {
  en: string;
  ar: string;
}

export type ExamTag = 'repeated' | 'on-exam' | 'trap';

export type FilterMode = 'all' | 'repeated' | 'exam-questions' | 'formulas';

export interface BulletItem {
  text: LocalizedText;
  examTag?: ExamTag;
  examSource?: string;
  isFormula?: boolean;
  isExamQuestion?: boolean;
}

export interface HeadingBlock {
  id?: string;
  type: 'heading';
  level: 2 | 3 | 4;
  text: LocalizedText;
  examTag?: ExamTag;
  examSource?: string;
  isFormula?: boolean;
  isExamQuestion?: boolean;
}

export interface ParagraphBlock {
  id?: string;
  type: 'paragraph';
  text: LocalizedText;
  examTag?: ExamTag;
  examSource?: string;
  isFormula?: boolean;
  isExamQuestion?: boolean;
}

export interface BulletsBlock {
  id?: string;
  type: 'bullets';
  title?: LocalizedText;
  items: BulletItem[];
  examTag?: ExamTag;
  examSource?: string;
  isFormula?: boolean;
  isExamQuestion?: boolean;
}

export interface TableBlock {
  id?: string;
  type: 'table';
  caption?: LocalizedText;
  headers: LocalizedText[];
  rows: LocalizedText[][];
  examTag?: ExamTag;
  examSource?: string;
  isFormula?: boolean;
  isExamQuestion?: boolean;
}

export interface CodeBlock {
  id?: string;
  type: 'code';
  language: string;
  code: string;
  caption?: LocalizedText;
  examTag?: ExamTag;
  examSource?: string;
  isFormula?: boolean;
  isExamQuestion?: boolean;
}

export interface MathBlock {
  id?: string;
  type: 'math';
  latex: string;
  caption?: LocalizedText;
  examTag?: ExamTag;
  examSource?: string;
  isFormula?: boolean;
  isExamQuestion?: boolean;
}

export interface ImageBlock {
  id?: string;
  type: 'image';
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
  examTag?: ExamTag;
  examSource?: string;
  isFormula?: boolean;
  isExamQuestion?: boolean;
}

export type CalloutVariant = 'repeated-exam' | 'on-exam' | 'exam-trap' | 'tip';

export interface CalloutBlock {
  id?: string;
  type: 'callout';
  variant: CalloutVariant;
  title: LocalizedText;
  body: LocalizedText;
  examSource?: string;
  items?: LocalizedText[];
  isFormula?: boolean;
  isExamQuestion?: boolean;
}

export type ContentBlock =
  | HeadingBlock
  | ParagraphBlock
  | BulletsBlock
  | TableBlock
  | CodeBlock
  | MathBlock
  | ImageBlock
  | CalloutBlock;

export type SectionType = 'lecture' | 'worked-problems' | 'cheat-sheet';

export interface LectureSection {
  id: string;
  numberLabel: LocalizedText;
  title: LocalizedText;
  subtitle?: LocalizedText;
  sectionType: SectionType;
  estimatedReadMinutes: number;
  blocks: ContentBlock[];
}

export interface Course {
  slug: string;
  code: string;
  title: LocalizedText;
  shortDescription: LocalizedText;
  lecturer: LocalizedText;
  lectureCount: number;
  examCoverage: LocalizedText;
  pageEstimate: LocalizedText;
  accentEmoji: string;
  badges: LocalizedText[];
  sections: LectureSection[];
}
