"use client";

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Guard from '@/components/Guard';
import Header from '@/components/Header';
import ThinkingPanel from '@/components/ThinkingPanel';
import ResponseCard from '@/components/ResponseCard';
import FollowupModal from '@/components/FollowupModal';
import Toast from '@/components/Toast';

interface Example {
  id: string;
  input: string;
  thinking_logs: string[];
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
}

export default function AnalysisPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const exampleId = searchParams?.get('example');
  const customInput = searchParams?.get('input');

  const [examples, setExamples] = useState<Example[]>([]);
  const [currentInput, setCurrentInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [thinkingLogs, setThinkingLogs] = useState<string[]>([]);
  const [currentResponse, setCurrentResponse] = useState<Example['response'] | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalAction, setModalAction] = useState({ id: '', label: '' });
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  useEffect(() => {
    fetch('/api/mock/getMockResponses')
      .then((res) => res.json())
      .then((data) => {
        setExamples(data.examples);
        
        // Trigger analysis if params exist
        if (exampleId || customInput) {
          handleAnalysis(data.examples);
        }
      });
  }, [exampleId, customInput]);

  const handleAnalysis = (examplesList: Example[]) => {
    let example: Example | undefined;

    if (exampleId) {
      example = examplesList.find((ex) => ex.id === exampleId);
    } else if (customInput) {
      // For custom input, use the first example as fallback
      example = examplesList[0];
    }

    if (!example) return;

    setCurrentInput(example.input);
    setCurrentResponse(null);
    setIsThinking(true);
    setThinkingLogs(example.thinking_logs);
  };

  const handleThinkingComplete = () => {
    setIsThinking(false);
    const example = examples.find((ex) => ex.input === currentInput);
    if (example) {
      setCurrentResponse(example.response);
    }
  };

  const handleNewAnalysis = () => {
    router.push('/dashboard');
  };

  const handleFollowUpClick = (actionId: string, label: string) => {
    setModalAction({ id: actionId, label });
    setModalOpen(true);
  };

  const showToast = (message: string) => {
    setToastMessage(message);
    setToastVisible(true);
  };

  const handleModalComplete = (actionType: string, details: any) => {
    const newItem = {
      id: Date.now().toString(),
      timestamp: Date.now(),
      actionType,
      input: currentInput,
      summary: currentResponse?.summary || '',
      details,
    };

    // Use correct localStorage key
    const stored = localStorage.getItem('barley_recent_analyses');
    const existing = stored ? JSON.parse(stored) : [];
    const updated = [...existing, newItem];
    localStorage.setItem('barley_recent_analyses', JSON.stringify(updated));

    if (actionType === 'email') {
      showToast(`Email sent to ${details.to}`);
    } else if (actionType === 'meeting') {
      showToast('Calendar invite created');
    }
  };

  return (
    <Guard>
      <div className="min-h-screen bg-neutral-50 flex flex-col">
        <Header onNewAnalysis={handleNewAnalysis} />
        
        <main className="flex-1 py-10">
          <div className="max-w-4xl mx-auto px-6">
            {!currentInput && !isThinking && !currentResponse && (
              <div className="text-center py-16">
                <div className="w-16 h-16 rounded-full bg-black mx-auto mb-4 flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                </div>
                <h1 className="text-2xl font-semibold mb-2">Ask Barley</h1>
                <p className="text-neutral-500 mb-6">
                  Ask anything about your team's capacity, codebase, or project feasibility
                </p>
                <button
                  onClick={() => router.push('/dashboard')}
                  className="barley-btn-primary focus-ring"
                  tabIndex={0}
                >
                  Go to Dashboard
                </button>
              </div>
            )}

            {currentInput && (
              <div className="mb-6">
                <div className="barley-card">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-neutral-100 flex-shrink-0 flex items-center justify-center">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium mb-1 text-neutral-500">You asked:</p>
                      <p className="text-base">{currentInput}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {isThinking && (
              <ThinkingPanel
                logs={thinkingLogs}
                onComplete={handleThinkingComplete}
              />
            )}

            {currentResponse && !isThinking && (
              <div className="space-y-6">
                <ResponseCard
                  response={currentResponse}
                  onFollowUpClick={handleFollowUpClick}
                />

                <div className="flex justify-center">
                  <button
                    onClick={handleNewAnalysis}
                    className="barley-btn focus-ring"
                    tabIndex={0}
                  >
                    New Analysis
                  </button>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      {currentResponse && (
        <FollowupModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          actionId={modalAction.id}
          actionLabel={modalAction.label}
          response={currentResponse}
          input={currentInput}
          onComplete={handleModalComplete}
        />
      )}

      <Toast
        message={toastMessage}
        isVisible={toastVisible}
        onDismiss={() => setToastVisible(false)}
      />
    </Guard>
  );
}
