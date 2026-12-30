import { useState } from 'react';
import { sumOf } from '../utils/stats';
import { formatMoney } from '../utils/format';
const key = (d) => d.toLocaleDateString('en-CA');

export default function Calendar({ rows }) {
  const [picked, setPicked] = useState(new Date());
  const y = picked.getFullYear(), m = picked.getMonth();
  const blanks = (new Date(y, m, 1).getDay() + 6) % 7;
  const days = new Date(y, m + 1, 0).getDate();
  const spent = (d) => sumOf(rows, (r) => r.type === 'expense' && r.day === key(d));
  return (
    <section className="card">
      <div className="flex justify-between">
        <button aria-label="Previous month" onClick={() => setPicked(new Date(y, m - 1, 1))}>‹</button>
        <h2>{picked.toLocaleString('en', { month: 'long', year: 'numeric' })}</h2>
        <button aria-label="Next month" onClick={() => setPicked(new Date(y, m + 1, 1))}>›</button>
      </div>
      <div className="mt-3 grid grid-cols-7 gap-1 text-center text-sm">
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <span key={i} className="text-zinc-500">{d}</span>)}
        {Array.from({ length: blanks }, (_, i) => <span key={`b${i}`} />)}
        {Array.from({ length: days }, (_, i) => {
          const date = new Date(y, m, i + 1);
          return (
            <button key={i} onClick={() => setPicked(date)} className={`rounded-lg py-2 ${key(date) === key(picked) ? 'bg-blue-500' : 'bg-zinc-800/60'}`}>
              {i + 1}<span className="block h-1 text-[8px] leading-[4px] text-orange-400">{spent(date) ? '●' : ''}</span>
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-sm text-zinc-400">Spent on {picked.getDate()}: <b className="text-white">{formatMoney(spent(picked))}</b></p>
    </section>
  );
}
