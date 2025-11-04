"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface RecentItem {
  id: string;
  timestamp: number;
  actionType: string;
  input: string;
  details: any;
  summary?: string;
}

export default function RecentAnalyses() {
  const router = useRouter();
  const [items, setItems] = useState<RecentItem[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('barley_recent_analyses');
    if (stored) {
      try {
        setItems(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse recent analyses', e);
      }
    }
  }, []);

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    
    const days = Math.floor(hours / 24);
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days}d ago`;
    
    return date.toLocaleDateString();
  };

  const handleItemClick = (item: RecentItem) => {
    // Navigate to analysis page with context
    router.push(`/analysis?id=${item.id}`);
  };

  // Show mock data if no items
  const displayItems = items.length > 0 ? items.slice(-5).reverse() : [
    {
      id: '1',
      timestamp: Date.now() - 3600000,
      actionType: 'email',
      input: 'Can we add real-time notifications?',
      summary: 'Feasible with current backend capacity',
      details: { to: 'team@company.com' }
    },
    {
      id: '2',
      timestamp: Date.now() - 7200000,
      actionType: 'meeting',
      input: 'Add a referral system',
      summary: 'Needs frontend reallocation',
      details: { timeSlot: 'Tomorrow, 10:00 AM', duration: '30 min' }
    }
  ];

  if (displayItems.length === 0) return null;

  return (
    <div className="barley-card">
      <h3 className="text-base font-semibold mb-4">Recent Actions</h3>
      
      <div className="space-y-3">
        {displayItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleItemClick(item)}
            className="w-full text-left p-3 rounded-lg border border-neutral-200 hover:border-black hover:bg-neutral-50 transition-all focus-ring"
            tabIndex={0}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className={`inline-block px-2 py-0.5 rounded-md text-xs font-medium ${
                item.actionType === 'email' 
                  ? 'bg-neutral-100 border border-neutral-200 text-neutral-700' 
                  : 'bg-black text-white'
              }`}>
                {item.actionType === 'email' ? 'Email' : 'Meeting'}
              </span>
              <span className="text-xs text-neutral-500">
                {formatDate(item.timestamp)}
              </span>
            </div>
            
            <p className="text-sm font-medium truncate mb-1">
              {item.input.substring(0, 60)}
              {item.input.length > 60 ? '...' : ''}
            </p>
            
            {item.summary && (
              <p className="text-xs text-neutral-500 truncate">
                {item.summary}
              </p>
            )}
            
            {item.actionType === 'email' && (
              <p className="text-xs text-neutral-500 mt-1">
                Sent to {item.details.to}
              </p>
            )}
            
            {item.actionType === 'meeting' && (
              <p className="text-xs text-neutral-500 mt-1">
                Scheduled: {item.details.timeSlot}
              </p>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
