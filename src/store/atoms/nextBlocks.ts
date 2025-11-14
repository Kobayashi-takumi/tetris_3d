import { atom } from 'jotai';
import { BlockType } from '@/types';

export const nextBlocksAtom = atom<BlockType[]>([]);
