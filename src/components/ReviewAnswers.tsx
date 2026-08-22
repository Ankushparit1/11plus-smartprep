import type { Question } from '../types';
import { isShapeChoice } from '../types';
import ShapeIcon from './ShapeIcon';
import { getChoiceStyle } from '../lib/choiceStyle';

interface Props {
  questions: Question[];
  answers: number[];
  onBack: () => void;
}

export default function ReviewAnswers({ questions, answers, onBack }: Props) {
  const wrong = questions
    .map((question, i) => ({ question, selected: answers[i] }))
    .filter(({ question, selected }) => selected !== question.correctIndex);

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 px-6 py-16">
      <button onClick={onBack} className="self-start text-sm text-slate-400 hover:text-slate-200">
        ← Back to results
      </button>
      <h1 className="text-2xl font-bold text-slate-100">Review wrong answers</h1>

      {wrong.length === 0 && (
        <p className="text-slate-400">Nothing to review — you got every question right!</p>
      )}

      {wrong.map(({ question, selected }) => (
        <div key={question.id} className="flex flex-col gap-3 rounded-xl border border-slate-800 bg-slate-900/50 p-5">
          <h2 className="text-lg font-semibold text-slate-100">{question.prompt}</h2>
          {selected === -1 && <p className="text-xs text-slate-500">Not answered — time ran out</p>}

          {question.promptShapes && (
            <div className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-900/60 p-3">
              {question.promptShapes.map((shape, i) => (
                <ShapeIcon key={i} spec={shape} size={40} />
              ))}
              <span className="text-xl font-semibold text-slate-500">?</span>
            </div>
          )}

          <div className={`grid gap-2 ${isShapeChoice(question.choices[0]) ? 'grid-cols-2 sm:grid-cols-4' : ''}`}>
            {question.choices.map((choice, i) => {
              const shapeChoice = isShapeChoice(choice);
              const style = getChoiceStyle(i === question.correctIndex, i === selected, true);

              return (
                <div
                  key={i}
                  className={`rounded-lg border px-3 py-2 text-sm ${
                    shapeChoice ? 'flex items-center justify-center' : 'text-left text-slate-100'
                  } ${style}`}
                >
                  {shapeChoice ? <ShapeIcon spec={choice} size={36} /> : choice}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
