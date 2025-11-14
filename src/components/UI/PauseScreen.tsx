'use client';

import { useAtom } from 'jotai';
import { statusAtom } from '@/store';

export function PauseScreen() {
  const [status, setStatus] = useAtom(statusAtom);

  if (status !== 'paused') {
    return null;
  }

  const handleResume = () => {
    setStatus('playing');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-white mb-8">PAUSED</h1>
        <button
          onClick={handleResume}
          className="px-8 py-4 text-xl bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
        >
          Resume
        </button>
        <p className="mt-6 text-gray-300">Press P or ESC to resume</p>
      </div>
    </div>
  );
}
