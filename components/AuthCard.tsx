"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import mockUsers from '@/data/mock_users.json';

export default function AuthCard() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const user = mockUsers.users.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      localStorage.setItem(
        'barley_session',
        JSON.stringify({ email, ts: Date.now() })
      );
      router.push('/dashboard');
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="rounded-xl border border-neutral-200 bg-white shadow-sm p-8">
        <h1 className="text-2xl font-semibold mb-6">Sign in to Barley</h1>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm mb-2 text-neutral-600 font-medium">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              placeholder="founder@barley.ai"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm mb-2 text-neutral-600 font-medium">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2.5 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              placeholder="••••••••"
              required
            />
          </div>

          {error && (
            <div className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">{error}</div>
          )}

          <button
            type="submit"
            className="w-full px-4 py-2.5 bg-black text-white rounded-lg hover:bg-neutral-800 transition-colors font-medium"
          >
            Sign in
          </button>
        </form>

        <p className="mt-6 text-sm text-neutral-500 text-center">
          Demo credentials: founder@barley.ai / demo123
        </p>
      </div>
    </div>
  );
}
