export type ShapeKind = 'circle' | 'square' | 'triangle' | 'pentagon' | 'hexagon' | 'star';

export interface ShapeSpec {
  shape: ShapeKind;
  fill: string;
  rotation?: number; // degrees
  size?: number; // relative scale, default 1
}

export type Choice = string | ShapeSpec;

export interface Question {
  id: string;
  prompt: string;
  promptShapes?: ShapeSpec[];
  choices: Choice[];
  correctIndex: number;
}

export interface Subject {
  id: string;
  name: string;
  description: string;
  questions: Question[];
}

export function isShapeChoice(choice: Choice): choice is ShapeSpec {
  return typeof choice !== 'string';
}
