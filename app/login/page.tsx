"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AuthCard from '@/components/AuthCard';

export default function LoginPage() {
  const router = useRouter();

  useEffect(() => {
    const session = localStorage.getItem('barley_session');
    if (session) {
      router.push('/dashboard');
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col">
      <header className="border-b border-neutral-200 bg-white py-4 px-8">
        <h1 className="text-xl font-semibold">Barley</h1>
      </header>
      
      <main className="flex-1 flex items-center justify-center p-8">
        <AuthCard />
      </main>
    </div>
  );
}
