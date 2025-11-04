"use client";

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BarleyAvatar from './BarleyAvatar';

interface ThinkingPanelProps {
  logs: string[];
  onComplete?: () => void;
}

export default function ThinkingPanel({ logs, onComplete }: ThinkingPanelProps) {
  const [visibleLogs, setVisibleLogs] = useState<string[]>([]);
  const [completedLogs, setCompletedLogs] = useState<Set<number>>(new Set());
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (logs.length === 0) return;

    setVisibleLogs([]);
    setCompletedLogs(new Set());
    setProgress(0);

    logs.forEach((log, index) => {
      const delay = index * 700; // 700ms per log
      
      setTimeout(() => {
        setVisibleLogs((prev) => [...prev, log]);
        
        // Mark as completed after animation duration
        setTimeout(() => {
          setCompletedLogs((prev) => new Set([...prev, index]));
          const newProgress = ((index + 1) / logs.length) * 100;
          setProgress(newProgress);
          
          // If last log, wait 400ms then call onComplete
          if (index === logs.length - 1 && onComplete) {
            setTimeout(onComplete, 400);
          }
        }, 360); // Animation duration
      }, delay);
    });
  }, [logs, onComplete]);

  if (logs.length === 0) return null;

  return (
    <div className="barley-card">
      <div className="flex items-center gap-3 mb-4">
        <BarleyAvatar />
        <div>
          <h3 className="text-sm font-semibold">Barley is checking your codebase and team capacity...</h3>
          <p className="text-xs text-gray-500">Analyzing request</p>
        </div>
      </div>

      <div className="space-y-3 mb-4">
        <AnimatePresence mode="sync">
          {visibleLogs.map((log, index) => (
            <motion.div
              key={index}
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0, duration: 0.36 }}
              className="flex items-start gap-3 text-sm"
            >
              <span className="flex-shrink-0 mt-0.5">
                {completedLogs.has(index) ? (
                  <svg
                    className="w-4 h-4 text-black"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M3 8l3 3 7-7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin inline-block" />
                )}
              </span>
              <span className={completedLogs.has(index) ? 'text-gray-600' : 'text-black'}>
                {log}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1 bg-neutral-100 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-black"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.36, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
}
