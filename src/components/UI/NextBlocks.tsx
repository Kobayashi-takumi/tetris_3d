'use client';

import { useAtomValue } from 'jotai';
import { nextBlocksAtom } from '@/store';
import { BLOCK_COLORS } from '@/lib/utils/constants';

export function NextBlocks() {
  const nextBlocks = useAtomValue(nextBlocksAtom);

  return (
    <div className="absolute top-32 right-4 z-10 bg-black/50 p-4 rounded-lg text-white min-w-[200px]">
      <h2 className="text-xl font-bold mb-3 border-b border-white/30 pb-2">Next Blocks</h2>
      <div className="space-y-3">
        {nextBlocks.slice(0, 3).map((blockType, index) => (
          <div key={index} className="flex items-center gap-3">
            <span className="text-gray-300 w-6">{index + 1}.</span>
            <div
              className="w-8 h-8 rounded"
              style={{ backgroundColor: BLOCK_COLORS[blockType] }}
              title={`Block type: ${blockType}`}
            />
            <span className="font-semibold">{blockType}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
