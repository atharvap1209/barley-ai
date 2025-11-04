"use client";

export default function CurrentProgress() {
  const sprint = {
    name: "Sprint 24",
    progress: 72,
    completed: 12,
    remaining: 5
  };

  const teamUtilization = [
    { role: "Backend", percentage: 78 },
    { role: "Frontend", percentage: 92 }
  ];

  return (
    <div className="rounded-xl border border-neutral-200 bg-white shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold">Current Progress</h3>
        <svg className="w-5 h-5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      </div>
      
      <div className="space-y-4">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">{sprint.name}</span>
            <span className="text-sm text-neutral-500">{sprint.progress}%</span>
          </div>
          <div className="w-full h-2 bg-neutral-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-black transition-all duration-500"
              style={{ width: `${sprint.progress}%` }}
            />
          </div>
          <div className="flex items-center justify-between mt-2 text-xs text-neutral-500">
            <span>Completed: {sprint.completed} tasks</span>
            <span>Remaining: {sprint.remaining} tasks</span>
          </div>
        </div>

        <div className="pt-4 border-t border-neutral-100">
          <div className="text-xs font-medium text-neutral-500 uppercase mb-3">Team Utilization</div>
          <div className="space-y-3">
            {teamUtilization.map((team) => (
              <div key={team.role}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span>{team.role}</span>
                  <span className="font-medium">{team.percentage}%</span>
                </div>
                <div className="w-full h-2 bg-neutral-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-black transition-all duration-500"
                    style={{ width: `${team.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

