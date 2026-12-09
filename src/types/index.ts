export interface StudentUser {
  id: string;
  name: string;
  email: string;
  college: string;
  department: string;
  year: string;
  semester: string;
  targetGpa: string;
  avatarSeed?: string;
  savedMaterialsCount: number;
  studiedTopicsCount: number;
  revisionCompletedCount: number;
  quizTotalScore: number;
  quizzesTaken: number;
  bookmarkedQuestionIds: string[];
}

export interface Question2Mark {
  id: string;
  question: string;
  answer: string;
  keywords: string[];
  example?: string;
  tanglishExplanation?: string;
}

export interface MainHeading16Mark {
  heading: string;
  explanation: string;
  keyPoints: string[];
}

export interface Answer16Mark {
  id: string;
  topic: string;
  question: string;
  introduction: string;
  definition: string;
  mainHeadings: MainHeading16Mark[];
  detailedExplanation: string;
  diagramDescription: string;
  diagramFlowchart: string;
  examples: string[];
  advantages: string[];
  disadvantages: string[];
  conclusion: string;
  tanglishSummary?: string;
}

export interface ImportantPointsData {
  topic: string;
  keyConcepts: string[];
  definitions: { term: string; definition: string }[];
  importantKeywords: { keyword: string; significance: string }[];
  formulas: { name: string; formula: string; explanation: string }[];
  shortSummary: string;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  mastered?: boolean;
}

export interface Mnemonic {
  concept: string;
  acronym: string;
  phrase: string;
  explanation: string;
}

export interface SmartRevisionData {
  topic: string;
  flashcards: Flashcard[];
  mnemonics: Mnemonic[];
  oneMinuteRevision: string[];
  glossary: { term: string; meaning: string }[];
  formulaSheet: { formula: string; where: string; unit: string }[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizData {
  quizTitle: string;
  questions: QuizQuestion[];
}

export interface RepeatedQuestion {
  question: string;
  type: '2-mark' | '16-mark';
  frequency: number;
  yearsAppeared: string[];
  importance: 'High Probability' | 'Medium' | 'Frequent';
  tips: string;
}

export interface QuestionBankAnalysisData {
  subject: string;
  analyzedQuestionsCount: number;
  frequentlyRepeated: RepeatedQuestion[];
  unitWiseTrends: { unit: string; keyTopics: string[]; weightage: string }[];
  recommendations: string[];
}

export interface SyllabusUnit {
  unitNumber: number;
  title: string;
  topics: string[];
  key2MarkTopics: string[];
  key16MarkTopics: string[];
}

export interface SyllabusData {
  courseName: string;
  courseCode?: string;
  units: SyllabusUnit[];
}

export interface SavedMaterial {
  id: string;
  title: string;
  subject: string;
  unit: string;
  type: '2-mark' | '16-mark' | 'important-points' | 'revision' | 'quiz' | 'analysis' | 'syllabus';
  data: any;
  createdAt: string;
  isBookmarked?: boolean;
}

export interface RecentActivityItem {
  id: string;
  action: string;
  target: string;
  timestamp: string;
  type: 'generate' | 'revise' | 'quiz' | 'upload';
}
