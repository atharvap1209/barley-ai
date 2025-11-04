"use client";

export default function IdeasMissed() {
  const ideas = [
    {
      title: "Dark mode toggle",
      reason: "Not prioritized in Q1"
    },
    {
      title: "Export to PDF",
      reason: "Low customer demand"
    }
  ];

  return (
    <div className="rounded-xl border border-neutral-200 bg-white shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold">Ideas That Got Missed</h3>
        <svg className="w-5 h-5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      </div>
      
      <div className="space-y-3">
        {ideas.map((idea, index) => (
          <div key={index} className="py-2">
            <div className="font-medium text-sm">{idea.title}</div>
            <div className="text-xs text-neutral-500 mt-0.5">{idea.reason}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

