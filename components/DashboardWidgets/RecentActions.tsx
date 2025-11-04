"use client";

import { useEffect, useState } from 'react';

interface RecentItem {
  id: string;
  timestamp: number;
  actionType: string;
  input: string;
  details: any;
}

export default function RecentActions() {
  const [items, setItems] = useState<RecentItem[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('barley_recent');
    if (stored) {
      setItems(JSON.parse(stored));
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
    
    return date.toLocaleDateString();
  };

  // Show mock data if no items
  const displayItems = items.length > 0 ? items.slice(-3).reverse() : [
    {
      id: '1',
      timestamp: Date.now() - 3600000,
      actionType: 'email',
      input: 'Can we add real-time notifications?',
      details: { to: 'pm@company.com' }
    },
    {
      id: '2',
      timestamp: Date.now() - 7200000,
      actionType: 'meeting',
      input: 'Add a referral system',
      details: { time: 'Tomorrow, 10:00 AM', duration: '30 min' }
    }
  ];

  return (
    <div className="rounded-xl border border-neutral-200 bg-white shadow-sm p-6">
      <h3 className="text-base font-semibold mb-4">Recent Actions</h3>
      
      <div className="space-y-3">
        {displayItems.map((item) => (
          <div
            key={item.id}
            className="p-3 rounded-lg border border-neutral-200 hover:border-neutral-300 transition-colors"
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="inline-block px-2 py-0.5 bg-neutral-100 border border-neutral-200 rounded text-xs font-medium">
                {item.actionType === 'email' ? 'Email' : 'Meeting'}
              </span>
              <span className="text-xs text-neutral-500">
                {formatDate(item.timestamp)}
              </span>
            </div>
            
            <p className="text-sm text-neutral-600 truncate mb-1">
              {item.input}
            </p>
            
            {item.actionType === 'email' && (
              <p className="text-xs text-neutral-500">
                Sent to {item.details.to}
              </p>
            )}
            
            {item.actionType === 'meeting' && (
              <p className="text-xs text-neutral-500">
                Scheduled: {item.details.time}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

