import { formatMoney } from '../utils/format';
export default function TransactionList({ items, pages, query, onFilter, onEdit, onRemove, iconOf }) {
  return (
    <section className="card space-y-2">
      <div className="flex gap-2">
        <input className="field" placeholder="Search" value={query.search} onChange={(e) => onFilter({ search: e.target.value })} />
        <select className="field max-w-36" value={query.type} onChange={(e) => onFilter({ type: e.target.value })}>
          <option value="">All</option><option value="income">Income</option><option value="expense">Expense</option>
        </select>
      </div>
      {!items.length && <p className="text-sm text-zinc-400">No transactions found.</p>}
      {items.map((t) => (
        <div key={t._id} className="flex flex-wrap gap-3 border-b border-zinc-800 py-2 text-sm">
          <span className="flex-1">{iconOf(t.type, t.category)} {t.description}<small className="block text-zinc-400">{t.category} · {t.date.slice(0, 10)}</small></span>
          <b className={t.type === 'income' ? 'text-emerald-400' : ''}>{t.type === 'income' ? '+' : '−'}{formatMoney(t.amount)}</b>
          <button onClick={() => onEdit(t)}>Edit</button>
          <button className="text-red-400" onClick={() => confirm('Delete this transaction?') && onRemove(t._id)}>Delete</button>
        </div>
      ))}
      <div className="flex justify-between text-sm">
        <button disabled={query.page <= 1} onClick={() => onFilter({ page: query.page - 1 })}>Previous</button>
        <span>Page {query.page} of {pages}</span>
        <button disabled={query.page >= pages} onClick={() => onFilter({ page: query.page + 1 })}>Next</button>
      </div>
    </section>
  );
}
