import { useState } from 'react';
import SaraswatiScene from './SaraswatiScene';

interface Props {
  onComplete: () => void;
}

const RECITE_TARGET = 2;

export default function Welcome({ onComplete }: Props) {
  const [count, setCount] = useState(0);

  function recite() {
    if (count + 1 >= RECITE_TARGET) {
      setCount(RECITE_TARGET);
      setTimeout(onComplete, 500);
    } else {
      setCount((c) => c + 1);
    }
  }

  return (
    <div className="mx-auto flex max-w-lg flex-col items-center gap-6 px-6 py-16 text-center">
      <SaraswatiScene />

      <div>
        <h1 className="text-2xl font-bold text-slate-100">Saraswati Vandana</h1>
        <p className="mt-1 text-sm text-slate-400">A prayer before beginning study</p>
      </div>

      <div className="flex flex-col gap-2 rounded-xl border border-amber-500/20 bg-slate-900/50 p-6">
        <p className="text-lg leading-relaxed text-amber-200" lang="sa">
          ॐ सरस्वती नमस्तुभ्यं वरदे कामरूपिणि।
          <br />
          विद्यारम्भं करिष्यामि सिद्धिर्भवतु मे सदा॥
        </p>
        <p className="mt-2 text-sm italic text-slate-400">
          Om Saraswati Namastubhyam Varade Kaamarupini
          <br />
          Vidyaarambham Karishyaami Siddhirbhavatu Me Sada
        </p>
        <p className="mt-2 text-sm text-slate-500">
          "O Goddess Saraswati, giver of knowledge, I bow to you. I begin my studies; may I always
          find success."
        </p>
      </div>

      <button
        onClick={recite}
        disabled={count >= RECITE_TARGET}
        className="rounded-lg bg-amber-400 px-8 py-3 font-semibold text-slate-900 transition hover:bg-amber-300 disabled:opacity-70"
      >
        {count >= RECITE_TARGET ? 'Entering...' : `🙏 Recite (${count}/${RECITE_TARGET})`}
      </button>
    </div>
  );
}
