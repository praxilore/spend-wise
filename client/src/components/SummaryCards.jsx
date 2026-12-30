import { formatMoney } from '../utils/format';
export default function SummaryCards({ stats }) {
  const cards = [['Balance', stats.balance, 'text-white'], ['Income', stats.income, 'text-emerald-400'], ['Expenses', stats.expense, 'text-orange-400'], ['Udhar to receive', stats.toReceive, 'text-sky-400'], ['Udhar to pay', stats.toPay, 'text-violet-400']];
  return (
    <section className="grid grid-cols-2 gap-3 lg:grid-cols-5">
      {cards.map(([label, value, color]) => (
        <div className="card" key={label}>
          <p className="text-sm text-zinc-400">{label}</p>
          <p className={`text-xl font-semibold ${color}`}>{formatMoney(value)}</p>
        </div>
      ))}
    </section>
  );
}
