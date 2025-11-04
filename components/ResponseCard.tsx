"use client";

import { motion } from 'framer-motion';
import CapacityBars from './CapacityBars';
import BarleyAvatar from './BarleyAvatar';

interface ResponseCardProps {
  response: {
    verdict: string;
    summary: string;
    reasons: string[];
    resources_required: { [key: string]: string };
    current_bandwidth: { [key: string]: string };
    confidence: string;
    impact: string;
    next_steps: string[];
    follow_up: Array<{ label: string; action_id: string }>;
    tags: string[];
  };
  onFollowUpClick: (actionId: string, label: string) => void;
}

export default function ResponseCard({ response, onFollowUpClick }: ResponseCardProps) {
  const getVerdictStyle = (verdict: string) => {
    const v = verdict.toLowerCase();
    if (v.includes('feasible') && !v.includes('risky')) {
      return 'bg-black text-white border-black';
    }
    if (v.includes('risky')) {
      return 'bg-white text-black border-black';
    }
    if (v.includes('unrealistic')) {
      return 'bg-neutral-100 text-neutral-700 border-neutral-300';
    }
    return 'bg-neutral-100 text-neutral-700 border-neutral-300';
  };

  const getRoleIcon = (role: string) => {
    if (role.includes('backend')) {
      return (
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
        </svg>
      );
    }
    if (role.includes('frontend')) {
      return (
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      );
    }
    if (role.includes('qa')) {
      return (
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
    }
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.36 }}
      className="barley-card space-y-6"
    >
      {/* Header with Avatar */}
      <div className="flex items-start gap-3 pb-4 border-b border-neutral-100">
        <BarleyAvatar />
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium ${getVerdictStyle(response.verdict)}`}>
              {response.verdict}
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full border border-neutral-200 text-xs text-neutral-600">
              {response.confidence} confident
            </span>
          </div>
          <h2 className="text-lg font-medium leading-relaxed">{response.summary}</h2>
          
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-3">
            {response.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 bg-neutral-50 border border-neutral-200 rounded-md text-xs text-neutral-600"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Reasons */}
      <div>
        <h4 className="text-sm font-semibold text-neutral-500 uppercase mb-3">Reasons</h4>
        <ul className="space-y-2">
          {response.reasons.map((reason, index) => (
            <li key={index} className="flex items-start gap-2 text-sm">
              <span className="text-neutral-400 font-medium mt-0.5">{index + 1}.</span>
              <span>{reason}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Resources and Bandwidth Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-neutral-100">
        <div>
          <h4 className="text-sm font-semibold text-neutral-500 uppercase mb-3">Resources Required</h4>
          <div className="space-y-2">
            {Object.entries(response.resources_required).map(([key, value]) => (
              <div key={key} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-neutral-200 text-sm mr-2 mb-2">
                {getRoleIcon(key)}
                <span className="capitalize font-medium">{key.replace(/_/g, ' ')}:</span>
                <span className="text-neutral-600">{value}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <CapacityBars bandwidth={response.current_bandwidth} />
        </div>
      </div>

      {/* Impact */}
      <div className="pt-4 border-t border-neutral-100">
        <h4 className="text-sm font-semibold text-neutral-500 uppercase mb-2">Impact</h4>
        <p className="text-sm leading-relaxed">{response.impact}</p>
      </div>

      {/* Next Steps */}
      <div className="pt-4 border-t border-neutral-100">
        <h4 className="text-sm font-semibold text-neutral-500 uppercase mb-3">Next Steps</h4>
        <ol className="space-y-2">
          {response.next_steps.map((step, index) => (
            <li key={index} className="flex items-start gap-2 text-sm">
              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-neutral-100 flex items-center justify-center text-xs font-medium">
                {index + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Follow-up Actions */}
      <div className="pt-4 border-t border-neutral-100">
        <h4 className="text-sm font-semibold mb-3">Follow-up Actions</h4>
        <div className="flex flex-wrap gap-3">
          {response.follow_up.map((action) => (
            <button
              key={action.action_id}
              onClick={() => onFollowUpClick(action.action_id, action.label)}
              className="barley-btn-primary focus-ring"
              tabIndex={0}
            >
              {action.label}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
