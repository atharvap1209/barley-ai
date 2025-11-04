"use client";

import { useRouter } from 'next/navigation';
import { useState } from 'react';

interface HeaderProps {
  onNewAnalysis?: () => void;
}

export default function Header({ onNewAnalysis }: HeaderProps) {
  const router = useRouter();
  const [showMenu, setShowMenu] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('barley_session');
    router.push('/login');
  };

  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="px-8 py-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">Barley</h1>
        
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push('/dashboard')}
            className="px-4 py-2 text-sm text-neutral-600 hover:text-black transition-colors"
          >
            Try Demo
          </button>
          
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="flex items-center gap-3 hover:bg-neutral-50 rounded-lg px-3 py-2 transition-colors"
            >
              <div className="text-right">
                <div className="text-sm font-medium">Atharva Ajit</div>
                <div className="text-xs text-neutral-500">Founder</div>
              </div>
              <div className="w-10 h-10 rounded-full bg-black flex-shrink-0" />
            </button>

            {showMenu && (
              <div className="absolute right-0 mt-2 w-48 rounded-lg border border-neutral-200 bg-white shadow-lg py-1 z-50">
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-neutral-50 transition-colors"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
