# Phase 2: コアゲームロジック実装タスク

**目標**: ゲームの中核となるロジック（ブロック生成、衝突判定、移動・回転、ライン消去）の実装

**想定時間**: 6-8時間

**前提条件**: Phase 1（基盤構築）が完了していること

---

## 1. ブロック生成ロジック

### 1.1 lib/gameLogic/blockGenerator.ts
- [ ] `src/lib/gameLogic/blockGenerator.ts`ファイルを作成
- [ ] ランダムなBlockType生成関数を実装:
  ```typescript
  import { BlockType } from '@/types';

  const BLOCK_TYPES: BlockType[] = ['I', 'L', 'T', 'O', 'Z'];

  export function generateRandomBlockType(): BlockType {
    const index = Math.floor(Math.random() * BLOCK_TYPES.length);
    return BLOCK_TYPES[index];
  }
  ```

### 1.2 ブロックオブジェクト生成関数
- [ ] createBlock関数を実装:
  ```typescript
  import { Block, BlockType, Position3D } from '@/types';
  import { BLOCK_SHAPES } from '@/lib/utils/blockShapes';
  import { SPAWN_POSITION } from '@/lib/utils/constants';

  export function createBlock(type: BlockType, position?: Position3D): Block {
    return {
      type,
      position: position || SPAWN_POSITION,
      rotation: { x: 0, y: 0, z: 0 },
      cells: BLOCK_SHAPES[type],
    };
  }
  ```

### 1.3 複数Next用ブロック生成関数
- [ ] generateNextBlocks関数を実装:
  ```typescript
  export function generateNextBlocks(count: number): BlockType[] {
    return Array.from({ length: count }, () => generateRandomBlockType());
  }
  ```

**検証**:
```typescript
// テスト
import { createBlock, generateNextBlocks } from '@/lib/gameLogic/blockGenerator';
const block = createBlock('I');
console.log(block.type); // 'I'
console.log(block.cells.length); // 4

const nextBlocks = generateNextBlocks(3);
console.log(nextBlocks.length); // 3
```

---

## 2. 回転計算ユーティリティ

### 2.1 lib/utils/rotation.ts
- [ ] `src/lib/utils/rotation.ts`ファイルを作成
- [ ] X軸周り90度回転関数を実装:
  ```typescript
  import { Position3D } from '@/types';

  export function rotateAroundX(point: Position3D, clockwise: boolean): Position3D {
    const angle = clockwise ? Math.PI / 2 : -Math.PI / 2;
    const cos = Math.round(Math.cos(angle));
    const sin = Math.round(Math.sin(angle));

    return {
      x: point.x,
      y: point.y * cos - point.z * sin,
      z: point.y * sin + point.z * cos,
    };
  }
  ```

### 2.2 Y軸周り回転関数
- [ ] rotateAroundY関数を実装:
  ```typescript
  export function rotateAroundY(point: Position3D, clockwise: boolean): Position3D {
    const angle = clockwise ? Math.PI / 2 : -Math.PI / 2;
    const cos = Math.round(Math.cos(angle));
    const sin = Math.round(Math.sin(angle));

    return {
      x: point.x * cos + point.z * sin,
      y: point.y,
      z: -point.x * sin + point.z * cos,
    };
  }
  ```

### 2.3 Z軸周り回転関数
- [ ] rotateAroundZ関数を実装:
  ```typescript
  export function rotateAroundZ(point: Position3D, clockwise: boolean): Position3D {
    const angle = clockwise ? Math.PI / 2 : -Math.PI / 2;
    const cos = Math.round(Math.cos(angle));
    const sin = Math.round(Math.sin(angle));

    return {
      x: point.x * cos - point.y * sin,
      y: point.x * sin + point.y * cos,
      z: point.z,
    };
  }
  ```

**検証**:
```typescript
// テスト
const point = { x: 1, y: 0, z: 0 };
const rotated = rotateAroundZ(point, true);
console.log(rotated); // { x: 0, y: 1, z: 0 }
```

---

## 3. 衝突判定ロジック

### 3.1 lib/gameLogic/collision.ts
- [ ] `src/lib/gameLogic/collision.ts`ファイルを作成
- [ ] ブロックの絶対座標取得関数を実装:
  ```typescript
  import { Block, Position3D, GameField } from '@/types';
  import { isInBounds } from '@/lib/utils/validators';

  export function getAbsoluteCells(block: Block): Position3D[] {
    return block.cells.map((cell) => ({
      x: cell.x + block.position.x,
      y: cell.y + block.position.y,
      z: cell.z + block.position.z,
    }));
  }
  ```

### 3.2 フィールドセル占有チェック関数
- [ ] isFieldOccupied関数を実装:
  ```typescript
  export function isFieldOccupied(position: Position3D, field: GameField): boolean {
    if (!isInBounds(position)) {
      return false;
    }
    return field[position.x][position.y][position.z];
  }
  ```

### 3.3 衝突判定関数
- [ ] checkCollision関数を実装:
  ```typescript
  export function checkCollision(block: Block, field: GameField): boolean {
    const absoluteCells = getAbsoluteCells(block);

    for (const cell of absoluteCells) {
      // 範囲外チェック
      if (!isInBounds(cell)) {
        return true; // 衝突
      }

      // フィールド占有チェック
      if (isFieldOccupied(cell, field)) {
        return true; // 衝突
      }
    }

    return false; // 衝突なし
  }
  ```

**検証**:
```typescript
// テスト
const block = createBlock('I');
const emptyField = createEmptyField();
const collision = checkCollision(block, emptyField);
console.log(collision); // false（衝突なし）
```

---

## 4. ブロック移動・回転ロジック

### 4.1 lib/gameLogic/blockMovement.ts
- [ ] `src/lib/gameLogic/blockMovement.ts`ファイルを作成
- [ ] 移動方向の型定義を追加:
  ```typescript
  import { Block, Position3D } from '@/types';
  import { rotateAroundX, rotateAroundY, rotateAroundZ } from '@/lib/utils/rotation';

  export type Direction = 'x+' | 'x-' | 'y+' | 'y-' | 'z+' | 'z-';
  export type Axis = 'x' | 'y' | 'z';
  ```

### 4.2 移動関数
- [ ] moveBlock関数を実装:
  ```typescript
  export function moveBlock(block: Block, direction: Direction): Block {
    const delta: Position3D = { x: 0, y: 0, z: 0 };

    switch (direction) {
      case 'x+':
        delta.x = 1;
        break;
      case 'x-':
        delta.x = -1;
        break;
      case 'y+':
        delta.y = 1;
        break;
      case 'y-':
        delta.y = -1;
        break;
      case 'z+':
        delta.z = 1;
        break;
      case 'z-':
        delta.z = -1;
        break;
    }

    return {
      ...block,
      position: {
        x: block.position.x + delta.x,
        y: block.position.y + delta.y,
        z: block.position.z + delta.z,
      },
    };
  }
  ```

### 4.3 回転関数
- [ ] rotateBlock関数を実装:
  ```typescript
  export function rotateBlock(block: Block, axis: Axis, clockwise: boolean): Block {
    let rotateFn: (point: Position3D, clockwise: boolean) => Position3D;

    switch (axis) {
      case 'x':
        rotateFn = rotateAroundX;
        break;
      case 'y':
        rotateFn = rotateAroundY;
        break;
      case 'z':
        rotateFn = rotateAroundZ;
        break;
    }

    const rotatedCells = block.cells.map((cell) => rotateFn(cell, clockwise));

    // 回転角度を更新
    const newRotation = { ...block.rotation };
    newRotation[axis] = (newRotation[axis] + (clockwise ? 90 : -90)) % 360;

    return {
      ...block,
      cells: rotatedCells,
      rotation: newRotation,
    };
  }
  ```

**検証**:
```typescript
// テスト
const block = createBlock('I');
const moved = moveBlock(block, 'x+');
console.log(moved.position.x); // SPAWN_POSITION.x + 1

const rotated = rotateBlock(block, 'z', true);
console.log(rotated.rotation.z); // 90
```

---

## 5. ライン消去ロジック

### 5.1 lib/gameLogic/lineClear.ts
- [ ] `src/lib/gameLogic/lineClear.ts`ファイルを作成
- [ ] レイヤー完成チェック関数を実装:
  ```typescript
  import { GameField } from '@/types';
  import { FIELD_SIZE } from '@/lib/utils/constants';

  export function isLayerComplete(field: GameField, z: number): boolean {
    for (let x = 0; x < FIELD_SIZE.X; x++) {
      for (let y = 0; y < FIELD_SIZE.Y; y++) {
        if (!field[x][y][z]) {
          return false; // 1つでも空きがあれば未完成
        }
      }
    }
    return true; // すべて埋まっている
  }
  ```

### 5.2 完成レイヤー検出関数
- [ ] findCompleteLayersを実装:
  ```typescript
  export function findCompleteLayers(field: GameField): number[] {
    const completeLayers: number[] = [];

    for (let z = 0; z < FIELD_SIZE.Z; z++) {
      if (isLayerComplete(field, z)) {
        completeLayers.push(z);
      }
    }

    return completeLayers;
  }
  ```

### 5.3 レイヤー消去関数
- [ ] clearLayer関数を実装:
  ```typescript
  export function clearLayer(field: GameField, z: number): GameField {
    const newField = structuredClone(field);

    for (let x = 0; x < FIELD_SIZE.X; x++) {
      for (let y = 0; y < FIELD_SIZE.Y; y++) {
        newField[x][y][z] = false;
      }
    }

    return newField;
  }
  ```

### 5.4 上層ブロック落下関数
- [ ] dropBlocksAbove関数を実装:
  ```typescript
  export function dropBlocksAbove(field: GameField, clearedZ: number): GameField {
    const newField = structuredClone(field);

    for (let z = clearedZ + 1; z < FIELD_SIZE.Z; z++) {
      for (let x = 0; x < FIELD_SIZE.X; x++) {
        for (let y = 0; y < FIELD_SIZE.Y; y++) {
          newField[x][y][z - 1] = newField[x][y][z];
          newField[x][y][z] = false;
        }
      }
    }

    return newField;
  }
  ```

### 5.5 ライン消去メイン関数
- [ ] clearLines関数を実装:
  ```typescript
  export function clearLines(field: GameField): { field: GameField; linesCleared: number } {
    let newField = structuredClone(field);
    const completeLayers = findCompleteLayers(newField);

    // 下から順に処理
    completeLayers.sort((a, b) => a - b);

    for (const z of completeLayers) {
      newField = clearLayer(newField, z);
      newField = dropBlocksAbove(newField, z);
    }

    return {
      field: newField,
      linesCleared: completeLayers.length,
    };
  }
  ```

**検証**:
```typescript
// テスト
const testField = createEmptyField();
// z=0レイヤーを完全に埋める
for (let x = 0; x < 10; x++) {
  for (let y = 0; y < 10; y++) {
    testField[x][y][0] = true;
  }
}

const result = clearLines(testField);
console.log(result.linesCleared); // 1
console.log(isLayerComplete(result.field, 0)); // false（消去済み）
```

---

## 6. ゲームオーバー判定

### 6.1 lib/gameLogic/gameOver.ts
- [ ] `src/lib/gameLogic/gameOver.ts`ファイルを作成
- [ ] ゲームオーバー判定関数を実装:
  ```typescript
  import { Block, GameField } from '@/types';
  import { checkCollision } from './collision';

  export function checkGameOver(block: Block, field: GameField): boolean {
    // 新ブロック生成位置での衝突 = ゲームオーバー
    return checkCollision(block, field);
  }
  ```

**検証**:
```typescript
// テスト
const block = createBlock('I');
const emptyField = createEmptyField();
const gameOver = checkGameOver(block, emptyField);
console.log(gameOver); // false

// 生成位置を埋める
emptyField[5][5][18] = true;
const gameOverNow = checkGameOver(block, emptyField);
console.log(gameOverNow); // true（ゲームオーバー）
```

---

## 7. ユニットテスト作成

### 7.1 tests/gameLogic/blockGenerator.test.ts
- [ ] `tests/gameLogic/blockGenerator.test.ts`ファイルを作成
- [ ] テストを実装:
  ```typescript
  import { createBlock, generateRandomBlockType, generateNextBlocks } from '@/lib/gameLogic/blockGenerator';

  describe('blockGenerator', () => {
    test('createBlockは正しいブロックを生成する', () => {
      const block = createBlock('I');
      expect(block.type).toBe('I');
      expect(block.cells.length).toBe(4);
    });

    test('generateRandomBlockTypeは有効なBlockTypeを返す', () => {
      const type = generateRandomBlockType();
      expect(['I', 'L', 'T', 'O', 'Z']).toContain(type);
    });

    test('generateNextBlocksは指定数のブロックを生成する', () => {
      const blocks = generateNextBlocks(3);
      expect(blocks.length).toBe(3);
    });
  });
  ```

### 7.2 tests/gameLogic/collision.test.ts
- [ ] `tests/gameLogic/collision.test.ts`ファイルを作成
- [ ] 衝突判定のテストを実装:
  ```typescript
  import { checkCollision, getAbsoluteCells } from '@/lib/gameLogic/collision';
  import { createBlock } from '@/lib/gameLogic/blockGenerator';

  describe('collision', () => {
    test('空フィールドでは衝突しない', () => {
      const block = createBlock('I');
      const emptyField = createEmptyField();
      expect(checkCollision(block, emptyField)).toBe(false);
    });

    test('範囲外は衝突と判定される', () => {
      const block = createBlock('I', { x: -1, y: 5, z: 10 });
      const emptyField = createEmptyField();
      expect(checkCollision(block, emptyField)).toBe(true);
    });
  });
  ```

### 7.3 tests/gameLogic/blockMovement.test.ts
- [ ] `tests/gameLogic/blockMovement.test.ts`ファイルを作成
- [ ] 移動・回転のテストを実装

### 7.4 tests/gameLogic/lineClear.test.ts
- [ ] `tests/gameLogic/lineClear.test.ts`ファイルを作成
- [ ] ライン消去のテストを実装

### 7.5 tests/utils/rotation.test.ts
- [ ] `tests/utils/rotation.test.ts`ファイルを作成
- [ ] 回転計算のテストを実装

**検証**:
```bash
npm test
# すべてのテストが通ることを確認
```

---

## 8. 統合確認用ページ更新

### 8.1 app/page.tsx の更新
- [ ] `src/app/page.tsx`を更新
- [ ] ゲームロジックの動作確認用UIを追加:
  ```typescript
  'use client';

  import { useState } from 'react';
  import { createBlock, generateNextBlocks } from '@/lib/gameLogic/blockGenerator';
  import { moveBlock, rotateBlock } from '@/lib/gameLogic/blockMovement';

  export default function Home() {
    const [block, setBlock] = useState(() => createBlock('I'));

    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-24">
        <h1 className="text-4xl font-bold">3D Tetris - Phase 2</h1>

        <div className="mt-8">
          <p>ブロック種類: {block.type}</p>
          <p>位置: ({block.position.x}, {block.position.y}, {block.position.z})</p>
          <p>回転: ({block.rotation.x}°, {block.rotation.y}°, {block.rotation.z}°)</p>
        </div>

        <div className="mt-4 space-x-2">
          <button onClick={() => setBlock(moveBlock(block, 'x+'))} className="px-4 py-2 bg-blue-500 text-white rounded">
            X+
          </button>
          <button onClick={() => setBlock(moveBlock(block, 'x-'))} className="px-4 py-2 bg-blue-500 text-white rounded">
            X-
          </button>
          <button onClick={() => setBlock(rotateBlock(block, 'z', true))} className="px-4 py-2 bg-green-500 text-white rounded">
            Z軸回転
          </button>
        </div>
      </main>
    );
  }
  ```

**検証**:
```bash
npm run dev
# ブラウザでボタンをクリックして動作確認
```

---

## Phase 2 完了チェックリスト

### ブロック生成
- [x] blockGenerator.tsが作成されている
- [x] createBlock関数が動作する
- [x] generateRandomBlockType関数が動作する
- [x] generateNextBlocks関数が動作する

### 回転計算
- [x] rotation.tsが作成されている
- [x] 3軸すべての回転関数が動作する
- [x] 回転計算が正確である

### 衝突判定
- [x] collision.tsが作成されている
- [x] checkCollision関数が正しく動作する
- [x] 範囲外判定が正確
- [x] フィールド占有判定が正確

### ブロック移動・回転
- [x] blockMovement.tsが作成されている
- [x] moveBlock関数が6方向すべてで動作する
- [x] rotateBlock関数が3軸すべてで動作する

### ライン消去
- [x] lineClear.tsが作成されている
- [x] レイヤー完成判定が動作する
- [x] ライン消去処理が正しく動作する
- [x] 上層ブロック落下が正しく動作する

### ゲームオーバー
- [x] gameOver.tsが作成されている
- [x] ゲームオーバー判定が動作する

### ユニットテスト
- [x] 各ロジックのテストファイルが作成されている
- [x] すべてのテストが通過する
- [x] カバレッジが90%以上（目標）

### 動作確認
- [x] TypeScriptエラーがない
- [x] ESLintエラーがない
- [x] テストページで動作確認できる
- [x] `npm test`ですべてのテストが通る

---

## 次のステップ

Phase 2が完了したら、**Phase 3: 3D描画実装**に進む:
- `docs/tasks/phase3_3d_rendering.md`を参照

---

**Phase 2 想定時間**: 6-8時間
**完了日**: 2025-11-14
