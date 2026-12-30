import { sumOf } from '../utils/stats';
import { formatMoney } from '../utils/format';
const COLORS = ['#fb923c', '#34d399', '#facc15', '#60a5fa', '#c084fc', '#71717a'];

export default function SpendingDonut({ rows, iconOf }) {
  const month = new Date().toLocaleDateString('en-CA').slice(0, 7);
  const mine = rows.filter((r) => r.type === 'expense' && r.day.startsWith(month));
  const all = [...new Set(mine.map((r) => r.category))]
    .map((name) => ({ name, total: sumOf(mine, (r) => r.category === name) }))
    .sort((a, b) => b.total - a.total);
  const parts = all.length > 6 ? [...all.slice(0, 5), { name: 'Rest', total: sumOf(all.slice(5), () => true) }] : all;
  const total = sumOf(parts, () => true);
  let angle = 0;
  const stops = parts.map((p, i) => `${COLORS[i]} ${angle}% ${(angle += (p.total / total) * 100)}%`);
  return (
    <section className="card">
      <h2 className="text-lg">Spending this month</h2>
      <div className="mx-auto my-4 grid h-44 w-44 place-items-center rounded-full" style={{ background: total ? `conic-gradient(${stops})` : '#27272a' }}>
        <div className="grid h-32 w-32 place-items-center rounded-full bg-[#121214] text-center font-semibold">{formatMoney(total)}</div>
      </div>
      {!total && <p className="text-sm text-zinc-400">Add an expense to see the breakdown.</p>}
      {parts.map((p, i) => (
        <div key={p.name} className="flex justify-between py-1 text-sm">
          <span><b style={{ color: COLORS[i] }}>● </b>{iconOf('expense', p.name)} {p.name}</span>
          <span>{formatMoney(p.total)}</span>
        </div>
      ))}
    </section>
  );
}
