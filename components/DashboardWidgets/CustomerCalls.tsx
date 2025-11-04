"use client";

export default function CustomerCalls() {
  const calls = [
    {
      company: "Acme Corp",
      type: "Feature feedback",
      time: "Fri 3PM"
    },
    {
      company: "TechStart Inc",
      type: "Discovery call",
      time: "Mon 11AM"
    }
  ];

  return (
    <div className="rounded-xl border border-neutral-200 bg-white shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold">Customer Calls</h3>
        <svg className="w-5 h-5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      </div>
      
      <div className="space-y-3">
        {calls.map((call, index) => (
          <div 
            key={index}
            className="flex items-center gap-3 p-3 rounded-lg border border-neutral-200 hover:border-neutral-300 transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-neutral-100 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="font-medium text-sm">{call.company}</div>
              <div className="text-xs text-neutral-500 mt-0.5">
                {call.type} • {call.time}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

