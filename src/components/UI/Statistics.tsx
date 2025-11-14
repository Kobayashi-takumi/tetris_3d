'use client';

import { useAtomValue } from 'jotai';
import { statusAtom, statisticsAtom } from '@/store';

/**
 * Formats elapsed time in seconds to MM:SS format
 * @param seconds - Total seconds elapsed
 * @returns Formatted time string (MM:SS)
 */
function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
}

export function Statistics() {
  const status = useAtomValue(statusAtom);
  const statistics = useAtomValue(statisticsAtom);

  const statusColors = {
    idle: 'text-gray-400',
    playing: 'text-green-400',
    paused: 'text-yellow-400',
    gameover: 'text-red-400',
  };

  return (
    <div className="absolute top-4 right-4 z-10 bg-black/50 p-4 rounded-lg text-white min-w-[200px]">
      <h2 className="text-xl font-bold mb-3 border-b border-white/30 pb-2">Statistics</h2>
      <div className="space-y-2">
        <div className="flex justify-between">
          <span className="text-gray-300">Status:</span>
          <span className={`font-semibold uppercase ${statusColors[status]}`}>{status}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-300">Lines:</span>
          <span className="font-semibold">{statistics.linesCleared}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-300">Time:</span>
          <span className="font-semibold font-mono">{formatTime(statistics.elapsedTime)}</span>
        </div>
      </div>
    </div>
  );
}
