import { useState } from 'react';
export default function TransactionForm({ editing, categories, onSave, onDone }) {
  const [type, setType] = useState(editing?.type || 'expense');
  const names = categories.filter((c) => c.type === type);
  const missing = editing?.type === type && !names.some((c) => c.name === editing.category);
  const submit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const data = Object.fromEntries(new FormData(form));
    if (await onSave({ ...data, type, amount: Number(data.amount) }, editing?._id)) { form.reset(); onDone(); }
  };
  return (
    <form onSubmit={submit} className="card grid gap-2 sm:grid-cols-3">
      <div className="flex gap-2 sm:col-span-3">
        {[['expense', 'Expense'], ['income', 'Income']].map(([value, label]) => (
          <button type="button" key={value} onClick={() => setType(value)} className={`rounded-full px-4 py-1 ${type === value ? 'bg-white text-black' : 'bg-zinc-800'}`}>{label}</button>
        ))}
      </div>
      <input className="field" name="amount" type="number" step="0.01" min="0.01" placeholder="Amount (₹)" defaultValue={editing?.amount} required />
      <select key={type} className="field" name="category" aria-label={type === 'income' ? 'Income source' : 'Expense category'} defaultValue={editing?.type === type ? editing.category : names[0]?.name}>
        {missing && <option>{editing.category}</option>}
        {names.map((c) => <option key={c.name} value={c.name}>{c.icon} {c.name}</option>)}
      </select>
      <input className="field" name="date" type="date" defaultValue={editing?.date.slice(0, 10) || new Date().toLocaleDateString('en-CA')} required />
      <input className="field sm:col-span-2" name="description" placeholder="Description (for udhar, write the person’s name)" defaultValue={editing?.description} required />
      <button className="btn">{editing ? 'Save changes' : `Add ${type}`}</button>
      {editing && <button type="button" onClick={onDone}>Cancel</button>}
    </form>
  );
}
