import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const { setToken } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { data } = await api.post('/auth/login', form);
      setToken(data.token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <form onSubmit={submit} className="mx-auto mt-10 max-w-md space-y-4 rounded-xl border border-slate-800 bg-slate-900 p-6">
      <h1 className="text-2xl font-bold">Login</h1>
      <input className="w-full rounded bg-slate-800 p-2" placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
      <input className="w-full rounded bg-slate-800 p-2" placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
      {error && <p className="text-red-400">{error}</p>}
      <button className="w-full rounded bg-cyan-500 p-2 font-semibold text-slate-900" type="submit">Login</button>
      <p className="text-sm">No account? <Link className="text-cyan-400" to="/signup">Create one</Link></p>
    </form>
  );
}
