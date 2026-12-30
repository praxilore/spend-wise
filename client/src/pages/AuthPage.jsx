import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AuthPage({ signup }) {
  const auth = useAuth();
  const [error, setError] = useState('');
  const submit = async (e) => {
    e.preventDefault();
    try { await auth[signup ? 'register' : 'login'](Object.fromEntries(new FormData(e.target))); }
    catch (err) { setError(err.message); }
  };
  return (
    <main className="mx-auto mt-20 max-w-sm space-y-3 px-4">
      <h1 className="text-2xl font-semibold">SpendWise</h1>
      <form onSubmit={submit} className="card space-y-3">
        {signup && <input className="field" name="name" placeholder="Name" minLength={2} required />}
        <input className="field" name="email" type="email" placeholder="Email" required />
        <input className="field" name="password" type="password" placeholder="Password (8+ characters)" minLength={8} required />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button className="btn w-full">{signup ? 'Create account' : 'Log in'}</button>
      </form>
      <Link className="text-sm text-indigo-600" to={signup ? '/login' : '/register'}>
        {signup ? 'I already have an account' : 'Create a new account'}
      </Link>
    </main>
  );
}
