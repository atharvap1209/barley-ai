"use client";

export default function UpcomingMeetings() {
  const meetings = [
    {
      title: "Tech Review: Auth Feature",
      time: "Today, 2:00 PM",
      duration: "30 min"
    },
    {
      title: "Sprint Planning",
      time: "Tomorrow, 10:00 AM",
      duration: "60 min"
    }
  ];

  return (
    <div className="rounded-xl border border-neutral-200 bg-white shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold">Upcoming Meetings</h3>
        <svg className="w-5 h-5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </div>
      
      <div className="space-y-3">
        {meetings.map((meeting, index) => (
          <div 
            key={index}
            className="p-3 rounded-lg border border-neutral-200 hover:border-neutral-300 transition-colors"
          >
            <div className="font-medium text-sm">{meeting.title}</div>
            <div className="text-xs text-neutral-500 mt-1">
              {meeting.time} • {meeting.duration}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

