import { atom } from 'jotai';
import { GameStatus } from '@/types';

export const statusAtom = atom<GameStatus>('idle');
