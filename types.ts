export interface LoginCredentials {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
}

export enum QuestionType {
  CSAT = '수능형',
  SCHOOL = '내신형',
  WORKBOOK = '워크북'
}

export interface Exam {
  id: string;
  title: string;
  count: number;
  date: string;
}

export interface GeneratedQuestion {
  id: number;
  passage: string;
  question: string;
  choices: string[];
  answer: number; // 1-5 index
  explanation: string;
}

export interface WizardState {
  samples: string[];
  type: QuestionType | null;
  count: number;
  generatedQuestions: GeneratedQuestion[];
}

export interface GoogleSearchSource {
  web: {
    uri: string;
    title: string;
  }
}
