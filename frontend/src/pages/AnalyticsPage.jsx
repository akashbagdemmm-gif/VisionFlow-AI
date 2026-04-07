import { useEffect, useState } from 'react';
import api from '../services/api';

export default function AnalyticsPage() {
  const [goals, setGoals] = useState([]);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    Promise.all([api.get('/goals'), api.get('/tasks')]).then(([goalsRes, tasksRes]) => {
      setGoals(goalsRes.data);
      setTasks(tasksRes.data);
    });
  }, []);

  const completeTasks = tasks.filter((task) => task.status === 'done').length;
  const completionRate = tasks.length ? Math.round((completeTasks / tasks.length) * 100) : 0;

  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold">Analytics</h1>
      <div className="grid gap-3 md:grid-cols-3">
        <div className="rounded-lg bg-slate-900 p-4">Total Goals: <strong>{goals.length}</strong></div>
        <div className="rounded-lg bg-slate-900 p-4">Total Tasks: <strong>{tasks.length}</strong></div>
        <div className="rounded-lg bg-slate-900 p-4">Task Completion: <strong>{completionRate}%</strong></div>
      </div>
    </section>
  );
}
