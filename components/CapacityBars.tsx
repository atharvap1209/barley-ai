"use client";

interface CapacityBarsProps {
  bandwidth: {
    [key: string]: string;
  };
}

export default function CapacityBars({ bandwidth }: CapacityBarsProps) {
  const entries = Object.entries(bandwidth).map(([key, value]) => {
    const label = key.replace(/_/g, ' ').replace(/utilization/g, '').trim();
    const percentage = parseInt(value);
    
    return { label, percentage, value };
  });

  return (
    <div className="space-y-3">
      <h4 className="text-sm font-semibold text-neutral-500 uppercase">Current Bandwidth</h4>
      {entries.map(({ label, percentage, value }) => (
        <div key={label}>
          <div className="flex items-center justify-between text-sm mb-1.5">
            <span className="capitalize text-neutral-600">{label}</span>
            <span className="font-medium">{value}</span>
          </div>
          <div className="w-full h-2 bg-neutral-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-black transition-all duration-500"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
