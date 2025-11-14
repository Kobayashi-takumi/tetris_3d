'use client';

export function Controls() {
  const controls = [
    { label: 'Move Left', keys: 'A / ←' },
    { label: 'Move Right', keys: 'D / →' },
    { label: 'Move Forward', keys: 'W / ↑' },
    { label: 'Move Back', keys: 'S / ↓' },
    { label: 'Rotate Z (CW)', keys: 'E' },
    { label: 'Rotate Z (CCW)', keys: 'Q' },
    { label: 'Rotate X (CW)', keys: 'F' },
    { label: 'Rotate X (CCW)', keys: 'R' },
    { label: 'Rotate Y (CW)', keys: 'G' },
    { label: 'Rotate Y (CCW)', keys: 'T' },
    { label: 'Fast Drop', keys: 'Space' },
    { label: 'Hard Drop', keys: 'Enter / Shift' },
    { label: 'Pause', keys: 'P / Esc' },
  ];

  return (
    <div className="absolute bottom-4 left-4 z-10 bg-black/50 p-4 rounded-lg text-white max-w-[300px]">
      <h2 className="text-xl font-bold mb-3 border-b border-white/30 pb-2">Controls</h2>
      <div className="space-y-1 text-sm">
        {controls.map((control, index) => (
          <div key={index} className="flex justify-between gap-4">
            <span className="text-gray-300">{control.label}:</span>
            <span className="font-mono font-semibold text-blue-300">{control.keys}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
