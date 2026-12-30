import { useEffect, useState } from 'react';
import { categoryApi, transactionApi } from '../api';
import { useAuth } from '../context/AuthContext';

export function useTransactions() {
  const { expire } = useAuth();
  const [query, setQuery] = useState({ page: 1, type: '', search: '' });
  const [data, setData] = useState({ items: [], pages: 1, summary: null, custom: [] });
  const [error, setError] = useState('');
  const [version, setVersion] = useState(0);
  const handle = (e) => (e.status === 401 ? expire() : setError(e.message));

  useEffect(() => {
    let active = true;
    Promise.all([transactionApi.list(query), transactionApi.summary(), categoryApi.list()])
      .then(([list, summary, custom]) => active && setData({ ...list, summary, custom }))
      .catch(handle);
    return () => { active = false; };
  }, [query, version]);

  const mutate = async (action) => {
    try {
      setError('');
      await action();
      setVersion((v) => v + 1);
      return true;
    } catch (e) { handle(e); return false; }
  };
  return {
    ...data, query, error,
    filter: (changes) => setQuery((q) => ({ ...q, page: 1, ...changes })),
    save: (body, id) => mutate(() => transactionApi.save(body, id)),
    addCategory: (body) => mutate(() => categoryApi.create(body)),
    removeCategory: (id) => mutate(() => categoryApi.remove(id)),
    remove: (id) => mutate(() => transactionApi.remove(id)),
  };
}
