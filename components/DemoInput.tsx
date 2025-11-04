"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function DemoInput() {
  const router = useRouter();
  const [input, setInput] = useState('');

  const examples = [
    { id: 'referral', label: 'Referral' },
    { id: 'bandwidth', label: 'Bandwidth' },
    { id: 'migration', label: 'Migration' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      router.push(`/analysis?input=${encodeURIComponent(input)}`);
    }
  };

  const handleExampleClick = (exampleId: string) => {
    router.push(`/analysis?example=${exampleId}`);
  };

  return (
    <div className="barley-card">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center flex-shrink-0">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        </div>
        <div>
          <h2 className="text-lg font-semibold">Ask Barley anything</h2>
          <p className="text-sm text-neutral-500">Get instant feasibility checks</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full px-4 py-3 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black resize-none"
            rows={3}
            placeholder="Ask Barley about your team's capacity, codebase, or a new idea you're unsure about..."
            tabIndex={0}
          />
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <button
            type="submit"
            disabled={!input.trim()}
            className="barley-btn-primary focus-ring disabled:opacity-40 disabled:cursor-not-allowed"
            tabIndex={0}
          >
            Ask Barley
          </button>

          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm text-neutral-500">Try asking Barley about:</span>
            {examples.map((example) => (
              <button
                key={example.id}
                type="button"
                onClick={() => handleExampleClick(example.id)}
                className="barley-btn focus-ring"
                tabIndex={0}
              >
                {example.label}
              </button>
            ))}
          </div>
        </div>
      </form>
    </div>
  );
}
