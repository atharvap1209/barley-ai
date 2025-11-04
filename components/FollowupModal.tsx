"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface FollowupModalProps {
  isOpen: boolean;
  onClose: () => void;
  actionId: string;
  actionLabel: string;
  response: {
    verdict: string;
    summary: string;
    reasons: string[];
    resources_required: { [key: string]: string };
    next_steps: string[];
  };
  input: string;
  onComplete: (actionType: string, details: any) => void;
}

export default function FollowupModal({
  isOpen,
  onClose,
  actionId,
  actionLabel,
  response,
  input,
  onComplete,
}: FollowupModalProps) {
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  // Generate time slots
  const generateTimeSlots = () => {
    const now = new Date();
    const slots = [];
    
    // Tomorrow 11:00 AM
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(11, 0, 0, 0);
    slots.push(formatTimeSlot(tomorrow));
    
    // Day after tomorrow 3:00 PM
    const dayAfter = new Date(now);
    dayAfter.setDate(dayAfter.getDate() + 2);
    dayAfter.setHours(15, 0, 0, 0);
    slots.push(formatTimeSlot(dayAfter));
    
    // In 3 days 10:00 AM
    const threeDays = new Date(now);
    threeDays.setDate(threeDays.getDate() + 3);
    threeDays.setHours(10, 0, 0, 0);
    slots.push(formatTimeSlot(threeDays));
    
    return slots;
  };

  const formatTimeSlot = (date: Date) => {
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const dayAfter = new Date(now);
    dayAfter.setDate(dayAfter.getDate() + 2);
    
    const dateStr = date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
    const timeStr = date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
    
    if (date.toDateString() === tomorrow.toDateString()) {
      return `Tomorrow, ${timeStr}`;
    } else if (date.toDateString() === dayAfter.toDateString()) {
      return `Day after tomorrow, ${timeStr}`;
    }
    return `${dateStr}, ${timeStr}`;
  };

  const timeSlots = generateTimeSlots();

  const handleSend = () => {
    if (actionId === 'create_doc_email') {
      onComplete('email', {
        to: 'team@company.com',
        subject: `Barley analysis: ${input.substring(0, 50)}...`,
        time: Date.now(),
      });
    } else if (actionId === 'schedule_call' && selectedSlot) {
      onComplete('meeting', {
        timeSlot: selectedSlot,
        duration: '30 min',
        time: Date.now(),
      });
    }
    onClose();
  };

  // Handle Escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black bg-opacity-30 z-40"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-xl border border-neutral-200 shadow-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-neutral-200 p-6 flex items-center justify-between">
                <h2 className="text-xl font-semibold">{actionLabel}</h2>
                <button
                  onClick={onClose}
                  className="text-neutral-400 hover:text-black text-2xl leading-none focus-ring rounded"
                  tabIndex={0}
                  aria-label="Close modal"
                >
                  ×
                </button>
              </div>

              <div className="p-6 space-y-6">
                {actionId === 'create_doc_email' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-neutral-600 mb-2">
                        To
                      </label>
                      <input
                        type="text"
                        value="team@company.com"
                        readOnly
                        className="w-full px-3 py-2 border border-neutral-200 rounded-lg bg-neutral-50"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-neutral-600 mb-2">
                        Subject
                      </label>
                      <input
                        type="text"
                        value={`Barley analysis: ${response.summary.substring(0, 60)}...`}
                        readOnly
                        className="w-full px-3 py-2 border border-neutral-200 rounded-lg bg-neutral-50"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-neutral-600 mb-2">
                        Content Preview
                      </label>
                      <div className="border border-neutral-200 rounded-lg p-4 bg-neutral-50 text-sm space-y-3 max-h-64 overflow-y-auto">
                        <div>
                          <strong>Verdict:</strong> {response.verdict}
                        </div>
                        <div>
                          <strong>Summary:</strong> {response.summary}
                        </div>
                        <div>
                          <strong>Reasons:</strong>
                          <ul className="list-disc list-inside mt-1 space-y-1">
                            {response.reasons.map((reason, index) => (
                              <li key={index}>{reason}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <strong>Resources Required:</strong>
                          <ul className="list-disc list-inside mt-1 space-y-1">
                            {Object.entries(response.resources_required).map(([key, value]) => (
                              <li key={key} className="capitalize">
                                {key.replace(/_/g, ' ')}: {value}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <strong>Next Steps:</strong>
                          <ol className="list-decimal list-inside mt-1 space-y-1">
                            {response.next_steps.map((step, index) => (
                              <li key={index}>{step}</li>
                            ))}
                          </ol>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {actionId === 'schedule_call' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-neutral-600 mb-2">
                        Select a time slot
                      </label>
                      <div className="space-y-2">
                        {timeSlots.map((slot) => (
                          <button
                            key={slot}
                            onClick={() => setSelectedSlot(slot)}
                            className={`w-full px-4 py-3 border rounded-lg text-left transition-all focus-ring ${
                              selectedSlot === slot
                                ? 'bg-black text-white border-black'
                                : 'bg-white hover:bg-neutral-50 border-neutral-200'
                            }`}
                            tabIndex={0}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-neutral-600 mb-2">
                        Duration
                      </label>
                      <input
                        type="text"
                        value="30 minutes"
                        readOnly
                        className="w-full px-3 py-2 border border-neutral-200 rounded-lg bg-neutral-50"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="sticky bottom-0 bg-white border-t border-neutral-200 p-6 flex justify-end gap-3">
                <button
                  onClick={onClose}
                  className="barley-btn focus-ring"
                  tabIndex={0}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSend}
                  disabled={actionId === 'schedule_call' && !selectedSlot}
                  className="barley-btn-primary focus-ring disabled:opacity-40 disabled:cursor-not-allowed"
                  tabIndex={0}
                >
                  {actionId === 'create_doc_email' ? 'Send' : 'Schedule'}
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
