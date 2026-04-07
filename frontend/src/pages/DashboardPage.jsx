import { useEffect, useState } from 'react';
import api from '../services/api';

export default function DashboardPage() {
  const [goals, setGoals] = useState([]);
  const [title, setTitle] = useState('');

  const fetchGoals = async () => {
    const { data } = await api.get('/goals');
    setGoals(data);
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const createGoal = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    await api.post('/goals', { title, description: 'Created from dashboard' });
    setTitle('');
    fetchGoals();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <form className="flex gap-2" onSubmit={createGoal}>
        <input className="flex-1 rounded bg-slate-800 p-2" placeholder="New goal" value={title} onChange={(e) => setTitle(e.target.value)} />
        <button className="rounded bg-cyan-500 px-4 py-2 font-semibold text-slate-900">Add Goal</button>
      </form>
      <div className="grid gap-3">
        {goals.map((goal) => (
          <article key={goal._id} className="rounded-lg border border-slate-800 bg-slate-900 p-4">
            <h3 className="font-semibold">{goal.title}</h3>
            <p className="text-sm text-slate-300">{goal.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
