export function getChoiceStyle(isCorrect: boolean, isChosen: boolean, revealed: boolean): string {
  if (!revealed) return 'border-slate-700 bg-slate-800/60 hover:border-slate-500';
  if (isCorrect) return 'border-emerald-500 bg-emerald-500/10 text-emerald-300';
  if (isChosen) return 'border-red-500 bg-red-500/10 text-red-300';
  return 'border-slate-800 bg-slate-800/30 text-slate-500';
}
