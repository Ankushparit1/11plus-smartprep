import { useState } from 'react';
import type { Subject } from '../types';
import { isShapeChoice } from '../types';
import ShapeIcon from './ShapeIcon';

interface Props {
  subject: Subject;
  onFinish: (score: number, total: number) => void;
  onExit: () => void;
}

export default function Quiz({ subject, onFinish, onExit }: Props) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const question = subject.questions[index];
  const isLast = index === subject.questions.length - 1;

  function choose(choiceIndex: number) {
    if (selected !== null) return;
    setSelected(choiceIndex);
    if (choiceIndex === question.correctIndex) {
      setScore((s) => s + 1);
    }
  }

  function next() {
    if (isLast) {
      onFinish(score, subject.questions.length);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 px-6 py-16">
      <div className="flex items-center justify-between text-sm text-slate-400">
        <button onClick={onExit} className="hover:text-slate-200">
          ← Change subject
        </button>
        <span>
          Question {index + 1} of {subject.questions.length} · Score {score}
        </span>
      </div>

      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
        <div
          className="h-full bg-amber-400 transition-all"
          style={{ width: `${((index + (selected !== null ? 1 : 0)) / subject.questions.length) * 100}%` }}
        />
      </div>

      <h2 className="text-2xl font-semibold text-slate-100">{question.prompt}</h2>

      {question.promptShapes && (
        <div className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-900/60 p-4">
          {question.promptShapes.map((shape, i) => (
            <ShapeIcon key={i} spec={shape} size={48} />
          ))}
          <span className="text-2xl font-semibold text-slate-500">?</span>
        </div>
      )}

      <div className={`grid gap-3 ${isShapeChoice(question.choices[0]) ? 'grid-cols-2 sm:grid-cols-4' : ''}`}>
        {question.choices.map((choice, i) => {
          const isCorrect = i === question.correctIndex;
          const isChosen = i === selected;
          const revealed = selected !== null;
          const shapeChoice = isShapeChoice(choice);

          let style = 'border-slate-700 bg-slate-800/60 hover:border-slate-500';
          if (revealed && isCorrect) style = 'border-emerald-500 bg-emerald-500/10 text-emerald-300';
          else if (revealed && isChosen && !isCorrect) style = 'border-red-500 bg-red-500/10 text-red-300';
          else if (revealed) style = 'border-slate-800 bg-slate-800/30 text-slate-500';

          return (
            <button
              key={i}
              onClick={() => choose(i)}
              disabled={revealed}
              className={`rounded-lg border px-4 py-3 transition ${
                shapeChoice ? 'flex items-center justify-center' : 'text-left text-slate-100'
              } ${style}`}
            >
              {shapeChoice ? <ShapeIcon spec={choice} size={48} /> : choice}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <button
          onClick={next}
          className="ml-auto rounded-lg bg-amber-400 px-6 py-2 font-semibold text-slate-900 transition hover:bg-amber-300"
        >
          {isLast ? 'See results' : 'Next question'}
        </button>
      )}
    </div>
  );
}
