export type ClassLevel = 'Class 6' | 'Class 7' | 'Class 8' | 'Class 9' | 'Class 10' | 'Class 11' | 'Class 12' | 'College';

export type Language = 'English' | 'Hindi' | 'Hinglish';

export type SubjectName = 'Mathematics' | 'Physics' | 'Chemistry' | 'Biology' | 'English' | 'Hindi' | 'History' | 'Computer Science';

export type ExplanationStyle = 'Explain Simply' | 'Step-by-Step' | 'More Examples' | 'Practice Questions';

export interface UserProfile {
  name: string;
  selectedClass: ClassLevel;
  preferredLanguage: Language;
  subjects: SubjectName[];
  board: string;
  streak: number;
  questionsAttempted: number;
  accuracy: number;
  isOnboarded: boolean;
  isAuthenticated?: boolean;
  authMethod?: 'google' | 'phone' | 'email';
  phoneNumber?: string;
  email?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'student' | 'ai';
  text: string;
  timestamp: string;
  subject?: SubjectName;
  formula?: string;
  steps?: string[];
  imageUri?: string;
  audioUri?: string;
  keyTakeaway?: string;
  practiceQuestion?: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface MathSolution {
  id: string;
  title: string;
  subject: SubjectName;
  classLevel: ClassLevel;
  question: string;
  given: string[];
  toFind: string;
  formula: string;
  steps: { stepNum: number; title: string; detail: string; mathExpr?: string }[];
  finalAnswer: string;
  verification: string;
  commonMistake: string;
}

export interface PracticeQuestion {
  id: string;
  subject: SubjectName;
  topic: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  type: 'MCQ' | 'Numerical' | 'True/False' | 'Short Answer';
  question: string;
  options?: string[];
  correctAnswer: string | number;
  explanation: string;
}

export interface FormulaCard {
  id: string;
  subject: SubjectName;
  chapter: string;
  formulaName: string;
  formulaExpr: string;
  variables: string;
  keyNote: string;
}

export interface QuizResult {
  date: string;
  subject: SubjectName;
  topic: string;
  score: number;
  total: number;
  accuracy: number;
  weakTopics: string[];
}
