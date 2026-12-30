import { useState } from 'react';
import { NavLink, Route, Routes } from 'react-router-dom';
import SummaryCards from '../components/SummaryCards';
import MonthlyChart from '../components/MonthlyChart';
import SpendingDonut from '../components/SpendingDonut';
import Calendar from '../components/Calendar';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';
import CategoriesPage from './CategoriesPage';
import { useAuth } from '../context/AuthContext';
import { useTransactions } from '../hooks/useTransactions';
import { DEFAULTS } from '../utils/categories';
import { getStats } from '../utils/stats';

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const tx = useTransactions();
  const [editing, setEditing] = useState(null);
  if (!tx.summary) return <p className="p-8">{tx.error || 'Loading…'}</p>;
  const categories = [...DEFAULTS, ...tx.custom];
  const iconOf = (type, name) => categories.find((c) => c.type === type && c.name === name)?.icon || '📦';
  const entry = <TransactionForm key={editing?._id || 'new'} editing={editing} categories={categories} onSave={tx.save} onDone={() => setEditing(null)} />;
  const list = <TransactionList items={tx.items} pages={tx.pages} query={tx.query} onFilter={tx.filter} onEdit={(t) => { setEditing(t); scrollTo(0, 0); }} onRemove={tx.remove} iconOf={iconOf} />;
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-4 p-4 md:flex-row">
      <nav className="card flex gap-2 md:w-48 md:flex-col md:self-start">
        <b className="hidden p-2 text-lg md:block">SpendWise</b>
        {[['/', '🏠 Overview'], ['/transactions', '🧾 Entries'], ['/categories', '🗂️ Categories']].map(([to, label]) => (
          <NavLink key={to} to={to} end className={({ isActive }) => `rounded-xl px-3 py-2 text-sm ${isActive ? 'bg-white text-black' : 'text-zinc-400'}`}>{label}</NavLink>
        ))}
        <button className="px-3 py-2 text-left text-sm text-zinc-400" onClick={logout}>Log out</button>
      </nav>
      <main className="min-w-0 flex-1 space-y-4">
        <h1 className="text-2xl">Hello, {user.name}</h1>
        {tx.error && <p className="text-red-400">{tx.error}</p>}
        <Routes>
          <Route index element={<>
            <SummaryCards stats={getStats(tx.summary)} />
            <div className="grid gap-4 lg:grid-cols-3"><div className="lg:col-span-2"><MonthlyChart rows={tx.summary} /></div><Calendar rows={tx.summary} /></div>
            <div className="grid gap-4 lg:grid-cols-3"><SpendingDonut rows={tx.summary} iconOf={iconOf} /><div className="space-y-4 lg:col-span-2">{entry}{list}</div></div>
          </>} />
          <Route path="transactions" element={<div className="space-y-4">{entry}{list}</div>} />
          <Route path="categories" element={<CategoriesPage categories={categories} onAdd={tx.addCategory} onRemove={tx.removeCategory} />} />
        </Routes>
      </main>
    </div>
  );
}
