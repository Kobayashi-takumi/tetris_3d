import { atom } from 'jotai';
import { Block } from '@/types';

export const currentBlockAtom = atom<Block | null>(null);
