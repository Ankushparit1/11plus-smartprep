import { useState } from 'react';
import type { Subject } from '../types';
import { getBestPercent } from '../lib/bestScores';
import { SECONDS_PER_QUESTION, formatTime } from '../lib/mockExam';

interface Props {
  subjects: Subject[];
  onSelect: (subjectId: string, timed: boolean) => void;
}

export default function SubjectSelect({ subjects, onSelect }: Props) {
  const [mode, setMode] = useState<'practice' | 'mock'>('practice');

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-8 px-6 py-16 text-center">
      <div>
        <h1 className="text-4xl font-bold text-slate-100">11+ SmartPrep</h1>
        <p className="mt-2 text-slate-400">Pick a subject to start practicing</p>
      </div>

      <div className="flex rounded-full border border-slate-700 bg-slate-800/60 p-1 text-sm font-semibold">
        <button
          onClick={() => setMode('practice')}
          className={`rounded-full px-4 py-1.5 transition ${
            mode === 'practice' ? 'bg-amber-400 text-slate-900' : 'text-slate-300 hover:text-slate-100'
          }`}
        >
          Practice
        </button>
        <button
          onClick={() => setMode('mock')}
          className={`rounded-full px-4 py-1.5 transition ${
            mode === 'mock' ? 'bg-amber-400 text-slate-900' : 'text-slate-300 hover:text-slate-100'
          }`}
        >
          Mock Exam
        </button>
      </div>
      {mode === 'mock' && (
        <p className="-mt-4 text-xs text-slate-400">
          Timed conditions — {SECONDS_PER_QUESTION}s per question, answers submit automatically when time runs out.
        </p>
      )}

      <div className="grid w-full gap-4 sm:grid-cols-3">
        {subjects.map((subject) => {
          const best = getBestPercent(subject.id);
          return (
            <button
              key={subject.id}
              onClick={() => onSelect(subject.id, mode === 'mock')}
              className="flex flex-col items-start gap-2 rounded-xl border border-slate-700 bg-slate-800/60 p-5 text-left transition hover:border-amber-400 hover:bg-slate-800"
            >
              <span className="text-lg font-semibold text-slate-100">{subject.name}</span>
              <span className="text-sm text-slate-400">{subject.description}</span>
              <div className="mt-2 flex items-center gap-3 text-xs font-medium">
                <span className="text-amber-400">
                  {subject.questions.length} questions
                  {mode === 'mock' && ` · ${formatTime(subject.questions.length * SECONDS_PER_QUESTION)}`}
                </span>
                {best !== null && <span className="text-emerald-400">Best {best}%</span>}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
