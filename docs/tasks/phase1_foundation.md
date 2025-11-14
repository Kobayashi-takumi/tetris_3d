# Phase 1: 基盤構築タスク

**目標**: TypeScript型システム、Jotai状態管理、基本Hooksの実装

**想定時間**: 3-4時間

**前提条件**: Phase 0（プロジェクト初期化）が完了していること

---

## 1. TypeScript型定義の完成

### 1.1 types/game.ts の完成
- [x] `src/types/game.ts`を開く
- [x] Position3D型が定義されていることを確認（Phase 0で作成済み）
- [x] GameStatus型が定義されていることを確認
- [x] Statistics型が定義されていることを確認
- [x] GameState型が定義されていることを確認

### 1.2 types/block.ts の完成
- [x] `src/types/block.ts`を開く
- [x] BlockType型が定義されていることを確認
- [x] Block型が定義されていることを確認
- [x] Rotation型を追加（必要に応じて）:
  ```typescript
  export type Rotation3D = {
    x: number;
    y: number;
    z: number;
  };
  ```

### 1.3 types/field.ts の完成
- [x] `src/types/field.ts`を開く
- [x] GameField型が定義されていることを確認
- [x] 必要に応じてフィールド関連の型を追加

### 1.4 types/index.ts 作成
- [x] `src/types/index.ts`ファイルを作成
- [x] すべての型を再エクスポート:
  ```typescript
  export * from './game';
  export * from './block';
  export * from './field';
  ```

**検証**:
```bash
npx tsc --noEmit
# エラーがないことを確認
```

---

## 2. 定数定義の完成

### 2.1 constants.ts の確認と拡張
- [x] `src/lib/utils/constants.ts`を開く
- [x] FIELD_SIZE定数を確認
- [x] GAME_CONFIG定数を確認
- [x] BLOCK_COLORS定数を確認

### 2.2 追加定数の定義
- [x] ブロック初期生成位置を追加:
  ```typescript
  export const SPAWN_POSITION: Position3D = {
    x: 5,
    y: 5,
    z: 18,
  } as const;
  ```
- [x] キーバインド定数を追加:
  ```typescript
  export const KEY_BINDINGS = {
    MOVE_LEFT: ['a', 'ArrowLeft'],
    MOVE_RIGHT: ['d', 'ArrowRight'],
    MOVE_FORWARD: ['w', 'ArrowUp'],
    MOVE_BACKWARD: ['s', 'ArrowDown'],
    ROTATE_Z_CW: ['e'],
    ROTATE_Z_CCW: ['q'],
    ROTATE_X_CW: ['f'],
    ROTATE_X_CCW: ['r'],
    ROTATE_Y_CW: ['g'],
    ROTATE_Y_CCW: ['t'],
    FAST_DROP: [' '],
    HARD_DROP: ['Enter', 'Shift'],
    PAUSE: ['p', 'Escape'],
    NEW_GAME: ['n'],
    CAMERA_RESET: ['c'],
  } as const;
  ```

**検証**:
```bash
cat src/lib/utils/constants.ts
# すべての定数が定義されていることを確認
```

---

## 3. ブロック形状定義の確認

### 3.1 blockShapes.ts の確認
- [x] `src/lib/utils/blockShapes.ts`を開く
- [x] 5種類すべてのブロック形状が定義されていることを確認
  - I型（4セル）
  - L型（4セル）
  - T型（4セル）
  - O型（8セル - 2x2x2立方体）
  - Z型（4セル）

### 3.2 ブロック形状のエクスポート確認
- [x] BLOCK_SHAPESが正しくエクスポートされていることを確認
- [x] 型注釈が正しいことを確認

**検証**:
```typescript
// テスト用コード（実際には実行不要）
import { BLOCK_SHAPES } from '@/lib/utils/blockShapes';
console.log(BLOCK_SHAPES.I.length); // 4
console.log(BLOCK_SHAPES.O.length); // 8
```

---

## 4. Jotai Atoms 作成

### 4.1 store/atoms/gameState.ts
- [x] `src/store/atoms/gameState.ts`ファイルを作成
- [x] statusAtomを定義:
  ```typescript
  import { atom } from 'jotai';
  import { GameStatus } from '@/types';

  export const statusAtom = atom<GameStatus>('idle');
  ```

### 4.2 store/atoms/field.ts
- [x] `src/store/atoms/field.ts`ファイルを作成
- [x] fieldAtomを定義:
  ```typescript
  import { atom } from 'jotai';
  import { GameField } from '@/types';
  import { FIELD_SIZE } from '@/lib/utils/constants';

  const createEmptyField = (): GameField => {
    return Array.from({ length: FIELD_SIZE.X }, () =>
      Array.from({ length: FIELD_SIZE.Y }, () =>
        Array.from({ length: FIELD_SIZE.Z }, () => false)
      )
    );
  };

  export const fieldAtom = atom<GameField>(createEmptyField());
  ```

### 4.3 store/atoms/currentBlock.ts
- [x] `src/store/atoms/currentBlock.ts`ファイルを作成
- [x] currentBlockAtomを定義:
  ```typescript
  import { atom } from 'jotai';
  import { Block } from '@/types';

  export const currentBlockAtom = atom<Block | null>(null);
  ```

### 4.4 store/atoms/nextBlocks.ts
- [x] `src/store/atoms/nextBlocks.ts`ファイルを作成
- [x] nextBlocksAtomを定義:
  ```typescript
  import { atom } from 'jotai';
  import { BlockType } from '@/types';

  export const nextBlocksAtom = atom<BlockType[]>([]);
  ```

### 4.5 store/atoms/statistics.ts
- [x] `src/store/atoms/statistics.ts`ファイルを作成
- [x] statisticsAtomを定義:
  ```typescript
  import { atom } from 'jotai';
  import { Statistics } from '@/types';

  export const statisticsAtom = atom<Statistics>({
    linesCleared: 0,
    elapsedTime: 0,
  });
  ```

### 4.6 store/index.ts
- [x] `src/store/index.ts`ファイルを作成
- [x] すべてのatomをエクスポート:
  ```typescript
  export * from './atoms/gameState';
  export * from './atoms/field';
  export * from './atoms/currentBlock';
  export * from './atoms/nextBlocks';
  export * from './atoms/statistics';
  ```

**検証**:
```bash
npx tsc --noEmit
# エラーがないことを確認
```

---

## 5. バリデーション関数作成

### 5.1 lib/utils/validators.ts
- [x] `src/lib/utils/validators.ts`ファイルを作成
- [x] 座標範囲チェック関数を定義:
  ```typescript
  import { Position3D } from '@/types';
  import { FIELD_SIZE } from './constants';

  export function isInBounds(position: Position3D): boolean {
    return (
      position.x >= 0 &&
      position.x < FIELD_SIZE.X &&
      position.y >= 0 &&
      position.y < FIELD_SIZE.Y &&
      position.z >= 0 &&
      position.z < FIELD_SIZE.Z
    );
  }

  export function isValidBlockType(type: string): boolean {
    return ['I', 'L', 'T', 'O', 'Z'].includes(type);
  }
  ```

**検証**:
```bash
npx tsc --noEmit
# エラーがないことを確認
```

---

## 6. カスタムフック: useKeyboard

### 6.1 hooks/useKeyboard.ts
- [x] `src/hooks/useKeyboard.ts`ファイルを作成
- [x] useKeyboardフックを実装:
  ```typescript
  import { useEffect, useState } from 'react';

  export function useKeyboard() {
    const [pressedKeys, setPressedKeys] = useState<Set<string>>(new Set());

    useEffect(() => {
      const handleKeyDown = (event: KeyboardEvent) => {
        setPressedKeys((prev) => new Set(prev).add(event.key.toLowerCase()));
      };

      const handleKeyUp = (event: KeyboardEvent) => {
        setPressedKeys((prev) => {
          const next = new Set(prev);
          next.delete(event.key.toLowerCase());
          return next;
        });
      };

      window.addEventListener('keydown', handleKeyDown);
      window.addEventListener('keyup', handleKeyUp);

      return () => {
        window.removeEventListener('keydown', handleKeyDown);
        window.removeEventListener('keyup', handleKeyUp);
      };
    }, []);

    const isKeyPressed = (key: string): boolean => {
      return pressedKeys.has(key.toLowerCase());
    };

    return { pressedKeys, isKeyPressed };
  }
  ```

**検証**:
```bash
npx tsc --noEmit
# エラーがないことを確認
```

---

## 7. テストページ作成

### 7.1 app/page.tsx を更新
- [x] `src/app/page.tsx`を開く
- [x] Jotai Providerのテストを追加:
  ```typescript
  'use client';

  import { useAtom } from 'jotai';
  import { statusAtom, statisticsAtom } from '@/store';

  export default function Home() {
    const [status, setStatus] = useAtom(statusAtom);
    const [statistics] = useAtom(statisticsAtom);

    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-24">
        <h1 className="text-4xl font-bold">3D Tetris</h1>
        <p className="mt-4 text-xl">Phase 1: 基盤構築完了</p>

        <div className="mt-8 space-y-4">
          <div>
            <p>ゲームステータス: {status}</p>
            <button
              onClick={() => setStatus('playing')}
              className="mt-2 px-4 py-2 bg-blue-500 text-white rounded"
            >
              Playing に変更
            </button>
          </div>

          <div>
            <p>消去ライン数: {statistics.linesCleared}</p>
            <p>経過時間: {statistics.elapsedTime}秒</p>
          </div>
        </div>
      </main>
    );
  }
  ```

**検証**:
```bash
npm run dev
# ブラウザでボタンをクリックして状態が変わることを確認
```

---

## 8. ユニットテスト準備（オプション）

### 8.1 Jest設定
- [x] `jest.config.js`ファイルを作成（必要に応じて）
- [x] テスト用の設定を追加

### 8.2 バリデーション関数のテスト
- [x] `tests/utils/validators.test.ts`ファイルを作成
- [x] `isInBounds`関数のテストを作成:
  ```typescript
  import { isInBounds } from '@/lib/utils/validators';

  describe('isInBounds', () => {
    test('範囲内の座標はtrueを返す', () => {
      expect(isInBounds({ x: 5, y: 5, z: 10 })).toBe(true);
    });

    test('範囲外の座標はfalseを返す', () => {
      expect(isInBounds({ x: -1, y: 5, z: 10 })).toBe(false);
      expect(isInBounds({ x: 10, y: 5, z: 10 })).toBe(false);
      expect(isInBounds({ x: 5, y: 10, z: 10 })).toBe(false);
      expect(isInBounds({ x: 5, y: 5, z: 20 })).toBe(false);
    });
  });
  ```

**検証**:
```bash
npm test
# テストが通ることを確認（Jest設定済みの場合）
```

---

## Phase 1 完了チェックリスト

### TypeScript型定義
- [x] すべての型定義ファイルが作成されている
- [x] types/index.tsで型がエクスポートされている
- [x] TypeScriptコンパイルエラーがない

### 定数・データ定義
- [x] constants.tsにすべての定数が定義されている
- [x] blockShapes.tsに5種類のブロック形状が定義されている
- [x] KEY_BINDINGSが定義されている

### Jotai状態管理
- [x] 5つのAtomファイルがすべて作成されている
  - statusAtom
  - fieldAtom
  - currentBlockAtom
  - nextBlocksAtom
  - statisticsAtom
- [x] store/index.tsでエクスポートされている

### ユーティリティ関数
- [x] validators.tsが作成されている
- [x] isInBounds関数が動作する
- [x] isValidBlockType関数が動作する

### カスタムフック
- [x] useKeyboardフックが作成されている
- [x] キー入力が正しく検出される

### 動作確認
- [x] `npm run dev`でサーバーが起動する
- [x] テストページでJotai atomが動作する
- [x] ボタンクリックで状態が変わる
- [x] TypeScriptエラーがない
- [x] ESLintエラーがない

---

## 次のステップ

Phase 1が完了したら、**Phase 2: コアゲームロジック実装**に進む:
- `docs/tasks/phase2_core_logic.md`を参照

---

**Phase 1 想定時間**: 3-4時間
**完了日**: 2025-11-14
