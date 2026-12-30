import { useState } from 'react';
import { sumOf } from '../utils/stats';
import { formatMoney } from '../utils/format';

export default function MonthlyChart({ rows }) {
  const [type, setType] = useState('expense');
  const now = new Date();
  const months = Array.from({ length: 12 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - 11 + i, 1);
    const key = d.toLocaleDateString('en-CA').slice(0, 7);
    return { key, label: d.toLocaleString('en', { month: 'short' }), total: sumOf(rows, (r) => r.type === type && r.day.startsWith(key)) };
  });
  const max = Math.max(1, ...months.map((m) => m.total));
  return (
    <section className="card">
      <div className="flex justify-between">
        <h2 className="text-lg">Last 12 months</h2>
        <select className="field !w-auto" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="expense">Expenses</option><option value="income">Income</option>
        </select>
      </div>
      <div className="mt-4 flex h-56 gap-2">
        {months.map((m) => (
          <div key={m.key} title={`${m.label}: ${formatMoney(m.total)}`} className="flex flex-1 flex-col items-center gap-1 text-xs text-zinc-400">
            <div className="flex w-full flex-1 items-end rounded-xl bg-zinc-800/50">
              <div className="w-full rounded-xl bg-blue-400" style={{ height: `${(m.total / max) * 100}%` }} />
            </div>
            {m.label}
          </div>
        ))}
      </div>
    </section>
  );
}
