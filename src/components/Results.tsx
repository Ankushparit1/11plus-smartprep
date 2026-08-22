interface Props {
  subjectName: string;
  score: number;
  total: number;
  onRetry: () => void;
  onChangeSubject: () => void;
}

export default function Results({ subjectName, score, total, onRetry, onChangeSubject }: Props) {
  const percent = Math.round((score / total) * 100);
  const message =
    percent >= 80 ? "Excellent work!" : percent >= 50 ? 'Good effort — keep practicing!' : 'Keep at it, you\'ll get there!';

  return (
    <div className="mx-auto flex max-w-lg flex-col items-center gap-6 px-6 py-24 text-center">
      <h1 className="text-3xl font-bold text-slate-100">{subjectName} complete</h1>
      <div className="text-6xl font-bold text-amber-400">{percent}%</div>
      <p className="text-slate-300">
        You scored {score} out of {total}
      </p>
      <p className="text-slate-400">{message}</p>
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
