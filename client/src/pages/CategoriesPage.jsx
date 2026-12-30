export default function CategoriesPage({ categories, onAdd, onRemove }) {
  const add = (type) => async (e) => {
    e.preventDefault();
    const form = e.target;
    const data = Object.fromEntries(new FormData(form));
    if (categories.some((c) => c.type === type && c.name.toLowerCase() === data.name.trim().toLowerCase())) return alert('That name already exists');
    if (await onAdd({ ...data, type })) form.reset();
  };
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {[['expense', 'Expense categories'], ['income', 'Income sources']].map(([type, title]) => (
        <section key={type} className="card">
          <h2 className="text-lg">{title}</h2>
          <form onSubmit={add(type)} className="my-3 flex gap-2">
            <input className="field !w-16" name="icon" aria-label="Icon (emoji)" defaultValue="⭐" maxLength={8} required />
            <input className="field" name="name" placeholder="New name" maxLength={40} required />
            <button className="btn">Add</button>
          </form>
          {categories.filter((c) => c.type === type).map((c) => (
            <div key={c.name} className="flex justify-between border-b border-zinc-800 py-2">
              <span>{c.icon} {c.name}</span>
              {c._id && <button className="text-sm text-red-400" onClick={() => confirm(`Delete ${c.name}? Past entries stay.`) && onRemove(c._id)}>Delete</button>}
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
