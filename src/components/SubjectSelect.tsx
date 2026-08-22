import type { Subject } from '../types';

interface Props {
  subjects: Subject[];
  onSelect: (subjectId: string) => void;
}

export default function SubjectSelect({ subjects, onSelect }: Props) {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-8 px-6 py-16 text-center">
      <div>
        <h1 className="text-4xl font-bold text-slate-100">11+ SmartPrep</h1>
        <p className="mt-2 text-slate-400">Pick a subject to start practicing</p>
      </div>
      <div className="grid w-full gap-4 sm:grid-cols-3">
        {subjects.map((subject) => (
          <button
            key={subject.id}
            onClick={() => onSelect(subject.id)}
            className="flex flex-col items-start gap-2 rounded-xl border border-slate-700 bg-slate-800/60 p-5 text-left transition hover:border-amber-400 hover:bg-slate-800"
          >
            <span className="text-lg font-semibold text-slate-100">{subject.name}</span>
            <span className="text-sm text-slate-400">{subject.description}</span>
            <span className="mt-2 text-xs font-medium text-amber-400">
              {subject.questions.length} questions
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
