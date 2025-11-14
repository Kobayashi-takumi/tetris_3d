# Phase 4: UI統合・ゲームループタスク

**目標**: UIコンポーネント、ゲームループ、キーボード操作の統合

**想定時間**: 6-8時間

**前提条件**: Phase 3（3D描画実装）が完了していること

---

## 1. UIコンポーネント作成

### 1.1 components/UI/Header.tsx
- [ ] `src/components/UI/Header.tsx`ファイルを作成
- [ ] ヘッダーコンポーネントを実装:
  ```typescript
  import { useAtom } from 'jotai';
  import { statusAtom } from '@/store';

  export function Header() {
    const [status, setStatus] = useAtom(statusAtom);

    const handleNewGame = () => {
      setStatus('playing');
      // ゲーム初期化処理（後で実装）
    };

    const handlePause = () => {
      setStatus(status === 'paused' ? 'playing' : 'paused');
    };

    return (
      <header className="absolute top-0 left-0 right-0 bg-gray-900/80 text-white p-4 z-10">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">3D Tetris</h1>

          <div className="space-x-2">
            <button
              onClick={handleNewGame}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded"
            >
              New Game
            </button>
            <button
              onClick={handlePause}
              className="px-4 py-2 bg-yellow-600 hover:bg-yellow-700 rounded"
              disabled={status === 'idle' || status === 'gameover'}
            >
              {status === 'paused' ? 'Resume' : 'Pause'}
            </button>
          </div>
        </div>
      </header>
    );
  }
  ```

### 1.2 components/UI/Statistics.tsx
- [ ] `src/components/UI/Statistics.tsx`ファイルを作成
- [ ] 統計情報表示コンポーネントを実装:
  ```typescript
  import { useAtomValue } from 'jotai';
  import { statisticsAtom, statusAtom } from '@/store';

  export function Statistics() {
    const statistics = useAtomValue(statisticsAtom);
    const status = useAtomValue(statusAtom);

    const formatTime = (seconds: number): string => {
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    return (
      <div className="absolute top-20 left-4 bg-gray-900/80 text-white p-4 rounded z-10 min-w-[200px]">
        <h2 className="text-xl font-bold mb-4">Statistics</h2>

        <div className="space-y-2">
          <div className="flex justify-between">
            <span>Status:</span>
            <span className="font-bold">{status}</span>
          </div>

          <div className="flex justify-between">
            <span>Lines:</span>
            <span className="font-bold">{statistics.linesCleared}</span>
          </div>

          <div className="flex justify-between">
            <span>Time:</span>
            <span className="font-bold">{formatTime(statistics.elapsedTime)}</span>
          </div>
        </div>
      </div>
    );
  }
  ```

### 1.3 components/UI/NextBlocks.tsx
- [ ] `src/components/UI/NextBlocks.tsx`ファイルを作成
- [ ] Next表示コンポーネントを実装:
  ```typescript
  import { useAtomValue } from 'jotai';
  import { nextBlocksAtom } from '@/store';
  import { BLOCK_COLORS } from '@/lib/utils/constants';

  export function NextBlocks() {
    const nextBlocks = useAtomValue(nextBlocksAtom);

    return (
      <div className="absolute top-20 right-4 bg-gray-900/80 text-white p-4 rounded z-10 min-w-[150px]">
        <h2 className="text-xl font-bold mb-4">Next</h2>

        <div className="space-y-3">
          {nextBlocks.slice(0, 3).map((type, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-2 bg-gray-800 rounded"
            >
              <span className="font-mono">{type}</span>
              <div
                className="w-6 h-6 rounded"
                style={{ backgroundColor: BLOCK_COLORS[type] }}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }
  ```

### 1.4 components/UI/Controls.tsx
- [ ] `src/components/UI/Controls.tsx`ファイルを作成
- [ ] 操作説明コンポーネントを実装:
  ```typescript
  export function Controls() {
    return (
      <div className="absolute bottom-4 left-4 bg-gray-900/80 text-white p-4 rounded z-10 text-sm">
        <h2 className="text-lg font-bold mb-2">Controls</h2>

        <div className="grid grid-cols-2 gap-x-4 gap-y-1">
          <div><kbd className="px-1 bg-gray-700 rounded">A/D</kbd> Move X</div>
          <div><kbd className="px-1 bg-gray-700 rounded">W/S</kbd> Move Y</div>
          <div><kbd className="px-1 bg-gray-700 rounded">Q/E</kbd> Rotate Z</div>
          <div><kbd className="px-1 bg-gray-700 rounded">R/F</kbd> Rotate X</div>
          <div><kbd className="px-1 bg-gray-700 rounded">T/G</kbd> Rotate Y</div>
          <div><kbd className="px-1 bg-gray-700 rounded">Space</kbd> Fast Drop</div>
          <div><kbd className="px-1 bg-gray-700 rounded">Enter</kbd> Hard Drop</div>
          <div><kbd className="px-1 bg-gray-700 rounded">P</kbd> Pause</div>
          <div><kbd className="px-1 bg-gray-700 rounded">C</kbd> Camera Reset</div>
          <div><kbd className="px-1 bg-gray-700 rounded">N</kbd> New Game</div>
        </div>
      </div>
    );
  }
  ```

### 1.5 components/UI/PauseScreen.tsx
- [ ] `src/components/UI/PauseScreen.tsx`ファイルを作成
- [ ] 一時停止画面コンポーネントを実装:
  ```typescript
  import { useSetAtom } from 'jotai';
  import { statusAtom } from '@/store';

  export function PauseScreen() {
    const setStatus = useSetAtom(statusAtom);

    return (
      <div className="absolute inset-0 bg-black/70 flex items-center justify-center z-20">
        <div className="bg-gray-900 text-white p-8 rounded-lg text-center">
          <h1 className="text-4xl font-bold mb-4">PAUSED</h1>
          <p className="mb-6">Press P or ESC to resume</p>
          <button
            onClick={() => setStatus('playing')}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded text-lg"
          >
            Resume
          </button>
        </div>
      </div>
    );
  }
  ```

### 1.6 components/UI/GameOverScreen.tsx
- [ ] `src/components/UI/GameOverScreen.tsx`ファイルを作成
- [ ] ゲームオーバー画面コンポーネントを実装:
  ```typescript
  import { useAtomValue, useSetAtom } from 'jotai';
  import { statisticsAtom, statusAtom } from '@/store';

  export function GameOverScreen() {
    const statistics = useAtomValue(statisticsAtom);
    const setStatus = useSetAtom(statusAtom);

    const handleRestart = () => {
      setStatus('playing');
      // ゲーム再初期化処理（後で実装）
    };

    return (
      <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-20">
        <div className="bg-gray-900 text-white p-8 rounded-lg text-center max-w-md">
          <h1 className="text-5xl font-bold mb-4 text-red-500">GAME OVER</h1>

          <div className="my-6 space-y-2 text-xl">
            <p>Lines Cleared: <span className="font-bold">{statistics.linesCleared}</span></p>
            <p>Time: <span className="font-bold">{statistics.elapsedTime}s</span></p>
          </div>

          <button
            onClick={handleRestart}
            className="px-6 py-3 bg-green-600 hover:bg-green-700 rounded text-lg"
          >
            Play Again
          </button>
        </div>
      </div>
    );
  }
  ```

---

## 2. ゲームループ実装

### 2.1 hooks/useGameLoop.ts
- [ ] `src/hooks/useGameLoop.ts`ファイルを作成
- [ ] ゲームループフックを実装:
  ```typescript
  import { useEffect, useRef } from 'react';
  import { useAtom, useAtomValue, useSetAtom } from 'jotai';
  import {
    statusAtom,
    currentBlockAtom,
    fieldAtom,
    nextBlocksAtom,
    statisticsAtom,
  } from '@/store';
  import { moveBlock } from '@/lib/gameLogic/blockMovement';
  import { checkCollision } from '@/lib/gameLogic/collision';
  import { clearLines } from '@/lib/gameLogic/lineClear';
  import { checkGameOver } from '@/lib/gameLogic/gameOver';
  import { createBlock, generateNextBlocks } from '@/lib/gameLogic/blockGenerator';
  import { GAME_CONFIG } from '@/lib/utils/constants';
  import { getAbsoluteCells } from '@/lib/gameLogic/collision';

  export function useGameLoop() {
    const status = useAtomValue(statusAtom);
    const [currentBlock, setCurrentBlock] = useAtom(currentBlockAtom);
    const [field, setField] = useAtom(fieldAtom);
    const [nextBlocks, setNextBlocks] = useAtom(nextBlocksAtom);
    const setStatistics = useSetAtom(statisticsAtom);
    const setStatus = useSetAtom(statusAtom);

    const lastFallTime = useRef(Date.now());

    useEffect(() => {
      if (status !== 'playing') return;

      const interval = setInterval(() => {
        const now = Date.now();
        const elapsed = now - lastFallTime.current;

        // 自動落下
        if (elapsed >= GAME_CONFIG.FALL_INTERVAL) {
          lastFallTime.current = now;

          if (currentBlock) {
            const moved = moveBlock(currentBlock, 'z-');

            if (checkCollision(moved, field)) {
              // 衝突 -> ブロック固定
              fixBlock();
            } else {
              // 落下成功
              setCurrentBlock(moved);
            }
          }
        }

        // 経過時間更新
        setStatistics((prev) => ({
          ...prev,
          elapsedTime: prev.elapsedTime + 1,
        }));
      }, 1000);

      return () => clearInterval(interval);
    }, [status, currentBlock, field]);

    const fixBlock = () => {
      if (!currentBlock) return;

      // フィールドに固定
      const newField = structuredClone(field);
      const cells = getAbsoluteCells(currentBlock);

      cells.forEach((cell) => {
        newField[cell.x][cell.y][cell.z] = true;
      });

      // ライン消去チェック
      const { field: clearedField, linesCleared } = clearLines(newField);
      setField(clearedField);

      if (linesCleared > 0) {
        setStatistics((prev) => ({
          ...prev,
          linesCleared: prev.linesCleared + linesCleared,
        }));
      }

      // 次のブロック生成
      spawnNextBlock();
    };

    const spawnNextBlock = () => {
      if (nextBlocks.length === 0) return;

      const [nextType, ...remaining] = nextBlocks;
      const newBlock = createBlock(nextType);

      // ゲームオーバーチェック
      if (checkGameOver(newBlock, field)) {
        setStatus('gameover');
        return;
      }

      setCurrentBlock(newBlock);
      setNextBlocks([...remaining, ...generateNextBlocks(1)]);
    };
  }
  ```

---

## 3. ゲームロジック統合フック

### 3.1 hooks/useGameLogic.ts
- [ ] `src/hooks/useGameLogic.ts`ファイルを作成
- [ ] キーボード操作とゲームロジックを統合:
  ```typescript
  import { useEffect } from 'react';
  import { useAtom, useAtomValue, useSetAtom } from 'jotai';
  import { currentBlockAtom, fieldAtom, statusAtom } from '@/store';
  import { moveBlock, rotateBlock } from '@/lib/gameLogic/blockMovement';
  import { checkCollision } from '@/lib/gameLogic/collision';
  import { useKeyboard } from './useKeyboard';

  export function useGameLogic() {
    const status = useAtomValue(statusAtom);
    const [currentBlock, setCurrentBlock] = useAtom(currentBlockAtom);
    const field = useAtomValue(fieldAtom);
    const { isKeyPressed } = useKeyboard();

    useEffect(() => {
      if (status !== 'playing' || !currentBlock) return;

      const handleKeyPress = (event: KeyboardEvent) => {
        const key = event.key.toLowerCase();
        let newBlock = currentBlock;

        // 移動
        if (key === 'a' || key === 'arrowleft') {
          newBlock = moveBlock(currentBlock, 'x-');
        } else if (key === 'd' || key === 'arrowright') {
          newBlock = moveBlock(currentBlock, 'x+');
        } else if (key === 'w' || key === 'arrowup') {
          newBlock = moveBlock(currentBlock, 'y+');
        } else if (key === 's' || key === 'arrowdown') {
          newBlock = moveBlock(currentBlock, 'y-');
        }
        // 回転
        else if (key === 'q') {
          newBlock = rotateBlock(currentBlock, 'z', false);
        } else if (key === 'e') {
          newBlock = rotateBlock(currentBlock, 'z', true);
        } else if (key === 'r') {
          newBlock = rotateBlock(currentBlock, 'x', false);
        } else if (key === 'f') {
          newBlock = rotateBlock(currentBlock, 'x', true);
        } else if (key === 't') {
          newBlock = rotateBlock(currentBlock, 'y', false);
        } else if (key === 'g') {
          newBlock = rotateBlock(currentBlock, 'y', true);
        }
        // 即座設置
        else if (key === 'enter' || key === 'shift') {
          // 最下点まで落下
          while (true) {
            const moved = moveBlock(newBlock, 'z-');
            if (checkCollision(moved, field)) {
              break;
            }
            newBlock = moved;
          }
        }

        // 衝突判定
        if (!checkCollision(newBlock, field)) {
          setCurrentBlock(newBlock);
        }
      };

      window.addEventListener('keydown', handleKeyPress);
      return () => window.removeEventListener('keydown', handleKeyPress);
    }, [status, currentBlock, field, setCurrentBlock]);
  }
  ```

---

## 4. ゲーム初期化ロジック

### 4.1 lib/gameLogic/gameInit.ts
- [ ] `src/lib/gameLogic/gameInit.ts`ファイルを作成
- [ ] ゲーム初期化関数を実装:
  ```typescript
  import { GameField } from '@/types';
  import { FIELD_SIZE } from '@/lib/utils/constants';
  import { createBlock, generateNextBlocks } from './blockGenerator';

  export function createEmptyField(): GameField {
    return Array.from({ length: FIELD_SIZE.X }, () =>
      Array.from({ length: FIELD_SIZE.Y }, () =>
        Array.from({ length: FIELD_SIZE.Z }, () => false)
      )
    );
  }

  export function initializeGame() {
    const field = createEmptyField();
    const nextBlocks = generateNextBlocks(4); // 3個 + 1個（現在のブロック用）
    const [firstType, ...remaining] = nextBlocks;
    const currentBlock = createBlock(firstType);

    return {
      field,
      currentBlock,
      nextBlocks: remaining,
      statistics: {
        linesCleared: 0,
        elapsedTime: 0,
      },
    };
  }
  ```

---

## 5. GameContainerコンポーネント

### 5.1 components/Game/GameContainer.tsx
- [ ] `src/components/Game/GameContainer.tsx`ファイルを作成
- [ ] ゲーム全体のコンテナコンポーネントを実装:
  ```typescript
  import { useAtomValue } from 'jotai';
  import { statusAtom } from '@/store';
  import { GameScene } from './GameScene';
  import { Header } from '../UI/Header';
  import { Statistics } from '../UI/Statistics';
  import { NextBlocks } from '../UI/NextBlocks';
  import { Controls } from '../UI/Controls';
  import { PauseScreen } from '../UI/PauseScreen';
  import { GameOverScreen } from '../UI/GameOverScreen';
  import { useGameLoop } from '@/hooks/useGameLoop';
  import { useGameLogic } from '@/hooks/useGameLogic';

  export function GameContainer() {
    const status = useAtomValue(statusAtom);

    useGameLoop();
    useGameLogic();

    return (
      <div className="relative w-full h-screen overflow-hidden">
        <Header />
        <Statistics />
        <NextBlocks />
        <Controls />

        <GameScene />

        {status === 'paused' && <PauseScreen />}
        {status === 'gameover' && <GameOverScreen />}
      </div>
    );
  }
  ```

---

## 6. メインページ統合

### 6.1 app/page.tsx 最終版
- [ ] `src/app/page.tsx`を更新:
  ```typescript
  'use client';

  import { useEffect } from 'react';
  import { useSetAtom } from 'jotai';
  import {
    fieldAtom,
    currentBlockAtom,
    nextBlocksAtom,
    statisticsAtom,
    statusAtom,
  } from '@/store';
  import { GameContainer } from '@/components/Game/GameContainer';
  import { initializeGame } from '@/lib/gameLogic/gameInit';

  export default function Home() {
    const setField = useSetAtom(fieldAtom);
    const setCurrentBlock = useSetAtom(currentBlockAtom);
    const setNextBlocks = useSetAtom(nextBlocksAtom);
    const setStatistics = useSetAtom(statisticsAtom);
    const setStatus = useSetAtom(statusAtom);

    useEffect(() => {
      // ゲーム初期化
      const gameState = initializeGame();
      setField(gameState.field);
      setCurrentBlock(gameState.currentBlock);
      setNextBlocks(gameState.nextBlocks);
      setStatistics(gameState.statistics);
      setStatus('idle');
    }, [setField, setCurrentBlock, setNextBlocks, setStatistics, setStatus]);

    return <GameContainer />;
  }
  ```

---

## 7. 一時停止・再開機能

### 7.1 Pキー・Escキーでの一時停止
- [ ] `useGameLogic.ts`に一時停止処理を追加:
  ```typescript
  useEffect(() => {
    const handlePause = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === 'p' || event.key === 'Escape') {
        setStatus((prev) => (prev === 'playing' ? 'paused' : prev === 'paused' ? 'playing' : prev));
      }
    };

    window.addEventListener('keydown', handlePause);
    return () => window.removeEventListener('keydown', handlePause);
  }, [setStatus]);
  ```

---

## 8. New Game機能

### 8.1 Header.tsxでの新規ゲーム処理
- [ ] `Header.tsx`のhandleNewGameを完成させる:
  ```typescript
  import { useSetAtom } from 'jotai';
  import {
    statusAtom,
    fieldAtom,
    currentBlockAtom,
    nextBlocksAtom,
    statisticsAtom,
  } from '@/store';
  import { initializeGame } from '@/lib/gameLogic/gameInit';

  export function Header() {
    const setStatus = useSetAtom(statusAtom);
    const setField = useSetAtom(fieldAtom);
    const setCurrentBlock = useSetAtom(currentBlockAtom);
    const setNextBlocks = useSetAtom(nextBlocksAtom);
    const setStatistics = useSetAtom(statisticsAtom);

    const handleNewGame = () => {
      const gameState = initializeGame();
      setField(gameState.field);
      setCurrentBlock(gameState.currentBlock);
      setNextBlocks(gameState.nextBlocks);
      setStatistics(gameState.statistics);
      setStatus('playing');
    };

    // ...
  }
  ```

---

## 9. 高速落下機能

### 9.1 Spaceキー長押しでの高速落下
- [ ] `useGameLoop.ts`に高速落下処理を追加:
  ```typescript
  import { useKeyboard } from './useKeyboard';

  export function useGameLoop() {
    const { isKeyPressed } = useKeyboard();
    // ...

    useEffect(() => {
      if (status !== 'playing') return;

      const fallInterval = isKeyPressed(' ')
        ? GAME_CONFIG.FALL_INTERVAL / GAME_CONFIG.FAST_FALL_MULTIPLIER
        : GAME_CONFIG.FALL_INTERVAL;

      const interval = setInterval(() => {
        // ... 落下処理
      }, fallInterval);

      return () => clearInterval(interval);
    }, [status, currentBlock, field, isKeyPressed]);
  }
  ```

---

## Phase 4 完了チェックリスト

### UIコンポーネント
- [x] Header.tsxが作成されている
- [x] Statistics.tsxが作成されている
- [x] NextBlocks.tsxが作成されている
- [x] Controls.tsxが作成されている
- [x] PauseScreen.tsxが作成されている
- [x] GameOverScreen.tsxが作成されている
- [x] すべてのUIが正しく表示される

### ゲームループ
- [x] useGameLoop.tsが作成されている
- [x] 自動落下が動作する
- [x] ブロック固定処理が動作する
- [x] ライン消去が動作する
- [x] 経過時間が更新される
- [x] 新ブロック生成が動作する
- [x] ゲームオーバー判定が動作する

### ゲームロジック統合
- [x] useGameLogic.tsが作成されている
- [x] キーボード操作がすべて動作する
  - [x] A/D: X軸移動
  - [x] W/S: Y軸移動
  - [x] Q/E: Z軸回転
  - [x] R/F: X軸回転
  - [x] T/G: Y軸回転
  - [x] Space: 高速落下
  - [x] Enter: 即座設置（ハードドロップ・即座に固定）
  - [x] P/Esc: 一時停止

### ゲーム初期化
- [x] gameInit.tsが作成されている
- [x] ゲーム初期化関数が動作する
- [x] New Gameボタンが動作する

### GameContainer
- [x] GameContainer.tsxが作成されている
- [x] すべてのUIが統合されている
- [x] ゲームループが動作する

### 動作確認
- [x] ゲームが最初から最後まで遊べる
- [x] ブロックが落ちてくる
- [x] ライン消去が動作する
- [x] ゲームオーバーになる
- [x] New Gameで再開できる
- [x] 一時停止/再開が動作する
- [x] TypeScriptエラーがない
- [x] ESLintエラーがない

---

## 次のステップ

Phase 4が完了したら、**Phase 5: 仕上げ・最適化**に進む:
- `docs/tasks/phase5_polish.md`を参照

---

**Phase 4 想定時間**: 6-8時間
**完了日**: 2025-11-14
