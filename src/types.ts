export interface Question {
  id: string;
  prompt: string;
  choices: string[];
  correctIndex: number;
}

export interface Subject {
  id: string;
  name: string;
  description: string;
  questions: Question[];
}
