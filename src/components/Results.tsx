import { useState } from 'react';
import type { Question } from '../types';
import { getBestPercent, recordBestPercent } from '../lib/bestScores';
import ReviewAnswers from './ReviewAnswers';

interface Props {
  subjectId: string;
  subjectName: string;
  timed: boolean;
  questions: Question[];
  answers: number[];
  score: number;
  total: number;
  onRetry: () => void;
  onChangeSubject: () => void;
}

export default function Results({
  subjectId,
  subjectName,
  timed,
  questions,
  answers,
  score,
  total,
  onRetry,
  onChangeSubject,
}: Props) {
  const [reviewing, setReviewing] = useState(false);
  const percent = Math.round((score / total) * 100);
  const message =
    percent >= 80 ? "Excellent work!" : percent >= 50 ? 'Good effort — keep practicing!' : 'Keep at it, you\'ll get there!';

  const [{ bestPercent, isNewBest }] = useState(() => {
    const isNewBest = recordBestPercent(subjectId, percent);
    const bestPercent = getBestPercent(subjectId) ?? percent;
    return { bestPercent, isNewBest };
  });

  if (reviewing) {
    return <ReviewAnswers questions={questions} answers={answers} onBack={() => setReviewing(false)} />;
  }

  const wrongCount = total - score;

  return (
    <div className="mx-auto flex max-w-lg flex-col items-center gap-6 px-6 py-24 text-center">
      {timed && (
        <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
          Mock Exam
        </span>
      )}
      <h1 className="text-3xl font-bold text-slate-100">{subjectName} complete</h1>
      <div className="text-6xl font-bold text-amber-400">{percent}%</div>
      <p className="text-slate-300">
        You scored {score} out of {total}
      </p>
      {isNewBest ? (
        <p className="rounded-full bg-emerald-500/10 px-4 py-1 text-sm font-semibold text-emerald-300">
          New best score!
        </p>
      ) : (
        <p className="text-sm text-slate-400">Best so far: {bestPercent}%</p>
      )}
      <p className="text-slate-400">{message}</p>
      {wrongCount > 0 && (
        <button
          onClick={() => setReviewing(true)}
          className="text-sm font-medium text-amber-400 hover:text-amber-300"
        >
          Review {wrongCount} wrong answer{wrongCount === 1 ? '' : 's'}
        </button>
      )}
      <div className="mt-4 flex gap-3">
        <button
          onClick={onRetry}
          className="rounded-lg bg-amber-400 px-6 py-2 font-semibold text-slate-900 transition hover:bg-amber-300"
        >
          Try again
        </button>
        <button
          onClick={onChangeSubject}
          className="rounded-lg border border-slate-700 px-6 py-2 font-semibold text-slate-200 transition hover:border-slate-500"
        >
          Choose another subject
        </button>
      </div>
    </div>
  );
}
