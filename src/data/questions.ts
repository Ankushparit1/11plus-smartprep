import type { Subject } from '../types';

export const subjects: Subject[] = [
  {
    id: 'maths',
    name: 'Maths',
    description: 'Arithmetic, fractions, percentages and word problems',
    questions: [
      { id: 'm1', prompt: '47 + 58 = ?', choices: ['95', '105', '115', '205'], correctIndex: 1 },
      { id: 'm2', prompt: 'What is 1/4 of 96?', choices: ['20', '22', '24', '26'], correctIndex: 2 },
      { id: 'm3', prompt: 'A book costs £8.50. What do 3 books cost?', choices: ['£24.50', '£25.00', '£25.50', '£26.50'], correctIndex: 2 },
      { id: 'm4', prompt: 'What is 7 × 9?', choices: ['56', '63', '69', '72'], correctIndex: 1 },
      { id: 'm5', prompt: 'Simplify the fraction 3/9', choices: ['1/2', '1/3', '2/3', '3/6'], correctIndex: 1 },
      { id: 'm6', prompt: 'What is 15% of 200?', choices: ['15', '20', '30', '35'], correctIndex: 2 },
      { id: 'm7', prompt: 'A train travels 60 miles per hour. How far does it travel in 2.5 hours?', choices: ['120 miles', '130 miles', '150 miles', '160 miles'], correctIndex: 2 },
      { id: 'm8', prompt: 'What is the next number? 2, 4, 8, 16, ?', choices: ['20', '24', '30', '32'], correctIndex: 3 },
    ],
  },
  {
    id: 'english',
    name: 'English',
    description: 'Vocabulary, spelling and grammar',
    questions: [
      { id: 'e1', prompt: 'Choose the synonym for "happy"', choices: ['Sad', 'Joyful', 'Angry', 'Tired'], correctIndex: 1 },
      { id: 'e2', prompt: 'Choose the antonym for "ancient"', choices: ['Modern', 'Old', 'Ruined', 'Ageless'], correctIndex: 0 },
      { id: 'e3', prompt: 'Which word is a noun?', choices: ['Quickly', 'Beautiful', 'Garden', 'Run'], correctIndex: 2 },
      { id: 'e4', prompt: 'Complete: She ___ to the shop yesterday.', choices: ['goes', 'went', 'going', 'go'], correctIndex: 1 },
      { id: 'e5', prompt: 'Choose the correctly spelled word', choices: ['Recieve', 'Receive', 'Receeve', 'Receve'], correctIndex: 1 },
      { id: 'e6', prompt: 'Choose the synonym for "enormous"', choices: ['Tiny', 'Huge', 'Narrow', 'Quiet'], correctIndex: 1 },
      { id: 'e7', prompt: 'Which sentence uses the apostrophe correctly for one dog?', choices: ["The dog's bone", "The dogs' bone", "The dogs's bone", "The dog bone's"], correctIndex: 0 },
      { id: 'e8', prompt: 'Choose the antonym for "brave"', choices: ['Cowardly', 'Strong', 'Bold', 'Fierce'], correctIndex: 0 },
    ],
  },
  {
    id: 'verbal-reasoning',
    name: 'Verbal Reasoning',
    description: 'Word puzzles, codes, sequences and analogies',
    questions: [
      { id: 'v1', prompt: 'Which word means the same as "start"?', choices: ['Finish', 'Begin', 'Stop', 'Pause'], correctIndex: 1 },
      { id: 'v2', prompt: 'Cat is to Kitten as Dog is to ___?', choices: ['Puppy', 'Cub', 'Foal', 'Calf'], correctIndex: 0 },
      { id: 'v3', prompt: 'Find the odd one out', choices: ['Apple', 'Banana', 'Carrot', 'Orange'], correctIndex: 2 },
      { id: 'v4', prompt: 'If the code for CAT is DBU (each letter moves forward by 1), what is the code for DOG?', choices: ['EPH', 'ENF', 'EPF', 'DPH'], correctIndex: 0 },
      { id: 'v5', prompt: 'Unscramble the letters to find a fruit: ELPPA', choices: ['APPEL', 'APPLE', 'PALEP', 'PAPEL'], correctIndex: 1 },
      { id: 'v6', prompt: 'What number continues the sequence? 3, 6, 12, 24, ?', choices: ['30', '36', '42', '48'], correctIndex: 3 },
      { id: 'v7', prompt: 'Find the odd one out', choices: ['Square', 'Triangle', 'Circle', 'Red'], correctIndex: 3 },
      { id: 'v8', prompt: 'A is taller than B. B is taller than C. Who is shortest?', choices: ['A', 'B', 'C', 'Cannot tell'], correctIndex: 2 },
    ],
  },
];
