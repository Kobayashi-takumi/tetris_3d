# Phase 3: 3D描画実装タスク

**目標**: Three.js/React Three Fiberによる3D描画システムの構築

**想定時間**: 6-8時間

**前提条件**: Phase 2（コアゲームロジック）が完了していること

---

## 1. Three.js基本設定

### 1.1 lib/three/materials.ts
- [ ] `src/lib/three/materials.ts`ファイルを作成
- [ ] ブロック用マテリアル作成関数を実装:
  ```typescript
  import * as THREE from 'three';
  import { BlockType } from '@/types';
  import { BLOCK_COLORS } from '@/lib/utils/constants';

  export function createBlockMaterial(type: BlockType): THREE.MeshStandardMaterial {
    return new THREE.MeshStandardMaterial({
      color: BLOCK_COLORS[type],
      metalness: 0.3,
      roughness: 0.4,
    });
  }

  export function createGhostMaterial(type: BlockType): THREE.MeshStandardMaterial {
    return new THREE.MeshStandardMaterial({
      color: BLOCK_COLORS[type],
      transparent: true,
      opacity: 0.3,
      metalness: 0.1,
      roughness: 0.8,
    });
  }
  ```

### 1.2 lib/three/geometries.ts
- [ ] `src/lib/three/geometries.ts`ファイルを作成
- [ ] 基本ジオメトリ作成関数を実装:
  ```typescript
  import * as THREE from 'three';

  export function createCellGeometry(): THREE.BoxGeometry {
    return new THREE.BoxGeometry(0.9, 0.9, 0.9); // 1x1セルより少し小さく（隙間を作る）
  }
  ```

### 1.3 lib/three/lights.ts
- [ ] `src/lib/three/lights.ts`ファイルを作成
- [ ] ライト設定を実装:
  ```typescript
  import * as THREE from 'three';

  export function createAmbientLight(): THREE.AmbientLight {
    return new THREE.AmbientLight(0xffffff, 0.4);
  }

  export function createDirectionalLight(): THREE.DirectionalLight {
    const light = new THREE.DirectionalLight(0xffffff, 0.8);
    light.position.set(10, 20, 15);
    light.castShadow = true;
    return light;
  }

  export function createHemisphereLight(): THREE.HemisphereLight {
    return new THREE.HemisphereLight(0xffffff, 0x444444, 0.3);
  }
  ```

**検証**:
```bash
npx tsc --noEmit
# エラーがないことを確認
```

---

## 2. GameFieldコンポーネント

### 2.1 components/Game/GameField.tsx
- [ ] `src/components/Game/GameField.tsx`ファイルを作成
- [ ] グリッド表示コンポーネントを実装:
  ```typescript
  import { Grid } from '@react-three/drei';
  import { FIELD_SIZE } from '@/lib/utils/constants';

  export function GameField() {
    return (
      <>
        {/* 床面グリッド */}
        <Grid
          position={[FIELD_SIZE.X / 2 - 0.5, FIELD_SIZE.Y / 2 - 0.5, 0]}
          args={[FIELD_SIZE.X, FIELD_SIZE.Y]}
          cellSize={1}
          cellThickness={0.5}
          cellColor="#6f6f6f"
          sectionSize={5}
          sectionThickness={1}
          sectionColor="#9d4b4b"
          fadeDistance={100}
          fadeStrength={1}
          rotation={[-Math.PI / 2, 0, 0]}
        />

        {/* フィールド境界線 */}
        <FieldBoundaries />
      </>
    );
  }

  function FieldBoundaries() {
    const points = [
      // 下面の4辺
      [0, 0, 0], [FIELD_SIZE.X, 0, 0],
      [FIELD_SIZE.X, 0, 0], [FIELD_SIZE.X, FIELD_SIZE.Y, 0],
      [FIELD_SIZE.X, FIELD_SIZE.Y, 0], [0, FIELD_SIZE.Y, 0],
      [0, FIELD_SIZE.Y, 0], [0, 0, 0],

      // 上面の4辺
      [0, 0, FIELD_SIZE.Z], [FIELD_SIZE.X, 0, FIELD_SIZE.Z],
      [FIELD_SIZE.X, 0, FIELD_SIZE.Z], [FIELD_SIZE.X, FIELD_SIZE.Y, FIELD_SIZE.Z],
      [FIELD_SIZE.X, FIELD_SIZE.Y, FIELD_SIZE.Z], [0, FIELD_SIZE.Y, FIELD_SIZE.Z],
      [0, FIELD_SIZE.Y, FIELD_SIZE.Z], [0, 0, FIELD_SIZE.Z],

      // 垂直の4辺
      [0, 0, 0], [0, 0, FIELD_SIZE.Z],
      [FIELD_SIZE.X, 0, 0], [FIELD_SIZE.X, 0, FIELD_SIZE.Z],
      [FIELD_SIZE.X, FIELD_SIZE.Y, 0], [FIELD_SIZE.X, FIELD_SIZE.Y, FIELD_SIZE.Z],
      [0, FIELD_SIZE.Y, 0], [0, FIELD_SIZE.Y, FIELD_SIZE.Z],
    ];

    return (
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={points.length}
            array={new Float32Array(points.flat())}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#444444" />
      </lineSegments>
    );
  }
  ```

**検証**:
```bash
npx tsc --noEmit
```

---

## 3. Blockコンポーネント

### 3.1 components/Game/Block.tsx
- [ ] `src/components/Game/Block.tsx`ファイルを作成
- [ ] ブロック3D表示コンポーネントを実装:
  ```typescript
  import { useMemo } from 'react';
  import * as THREE from 'three';
  import { Block as BlockType } from '@/types';
  import { createBlockMaterial, createCellGeometry } from '@/lib/three';
  import { getAbsoluteCells } from '@/lib/gameLogic/collision';

  type BlockProps = {
    block: BlockType;
  };

  export function Block({ block }: BlockProps) {
    const geometry = useMemo(() => createCellGeometry(), []);
    const material = useMemo(() => createBlockMaterial(block.type), [block.type]);

    const absoluteCells = useMemo(() => getAbsoluteCells(block), [block]);

    return (
      <group>
        {absoluteCells.map((cell, index) => (
          <mesh
            key={index}
            position={[cell.x + 0.5, cell.y + 0.5, cell.z + 0.5]}
            geometry={geometry}
            material={material}
          />
        ))}
      </group>
    );
  }
  ```

**検証**:
```bash
npx tsc --noEmit
```

---

## 4. GhostBlockコンポーネント

### 4.1 ゴースト位置計算関数
- [ ] `src/lib/gameLogic/ghost.ts`ファイルを作成
- [ ] ゴーストブロック位置計算を実装:
  ```typescript
  import { Block, GameField } from '@/types';
  import { checkCollision } from './collision';
  import { moveBlock } from './blockMovement';

  export function calculateGhostPosition(block: Block, field: GameField): Block {
    let ghost = { ...block };

    // Z方向に衝突するまで下げる
    while (true) {
      const moved = moveBlock(ghost, 'z-');
      if (checkCollision(moved, field)) {
        break;
      }
      ghost = moved;
    }

    return ghost;
  }
  ```

### 4.2 components/Game/GhostBlock.tsx
- [ ] `src/components/Game/GhostBlock.tsx`ファイルを作成
- [ ] ゴーストブロック表示コンポーネントを実装:
  ```typescript
  import { useMemo } from 'react';
  import { Block as BlockType } from '@/types';
  import { createGhostMaterial, createCellGeometry } from '@/lib/three';
  import { getAbsoluteCells } from '@/lib/gameLogic/collision';

  type GhostBlockProps = {
    block: BlockType;
  };

  export function GhostBlock({ block }: GhostBlockProps) {
    const geometry = useMemo(() => createCellGeometry(), []);
    const material = useMemo(() => createGhostMaterial(block.type), [block.type]);

    const absoluteCells = useMemo(() => getAbsoluteCells(block), [block]);

    return (
      <group>
        {absoluteCells.map((cell, index) => (
          <mesh
            key={index}
            position={[cell.x + 0.5, cell.y + 0.5, cell.z + 0.5]}
            geometry={geometry}
            material={material}
          />
        ))}
      </group>
    );
  }
  ```

---

## 5. Cameraコンポーネント

### 5.1 components/Game/Camera.tsx
- [ ] `src/components/Game/Camera.tsx`ファイルを作成
- [ ] カメラ設定コンポーネントを実装:
  ```typescript
  import { PerspectiveCamera } from '@react-three/drei';
  import { FIELD_SIZE } from '@/lib/utils/constants';

  export function Camera() {
    const centerX = FIELD_SIZE.X / 2;
    const centerY = FIELD_SIZE.Y / 2;
    const centerZ = FIELD_SIZE.Z / 2;

    return (
      <PerspectiveCamera
        makeDefault
        position={[centerX + 15, centerY + 15, centerZ + 10]}
        fov={75}
        near={0.1}
        far={1000}
      />
    );
  }
  ```

---

## 6. カメラ制御フック

### 6.1 hooks/useCameraControls.ts
- [ ] `src/hooks/useCameraControls.ts`ファイルを作成
- [ ] カメラ制御フックを実装:
  ```typescript
  import { useThree } from '@react-three/fiber';
  import { useEffect } from 'react';
  import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
  import { FIELD_SIZE } from '@/lib/utils/constants';

  export function useCameraControls() {
    const { camera, gl } = useThree();

    useEffect(() => {
      const controls = new OrbitControls(camera, gl.domElement);

      // ターゲット（見る点）をフィールド中央に設定
      controls.target.set(
        FIELD_SIZE.X / 2,
        FIELD_SIZE.Y / 2,
        FIELD_SIZE.Z / 2
      );

      controls.enableDamping = true;
      controls.dampingFactor = 0.05;
      controls.minDistance = 10;
      controls.maxDistance = 100;

      return () => {
        controls.dispose();
      };
    }, [camera, gl]);
  }
  ```

---

## 7. GameSceneコンポーネント

### 7.1 components/Game/GameScene.tsx
- [ ] `src/components/Game/GameScene.tsx`ファイルを作成
- [ ] Three.jsシーン全体を管理:
  ```typescript
  import { Canvas } from '@react-three/fiber';
  import { useAtomValue } from 'jotai';
  import { currentBlockAtom, fieldAtom } from '@/store';
  import { GameField } from './GameField';
  import { Block } from './Block';
  import { GhostBlock } from './GhostBlock';
  import { Camera } from './Camera';
  import { useCameraControls } from '@/hooks/useCameraControls';
  import { createAmbientLight, createDirectionalLight, createHemisphereLight } from '@/lib/three/lights';
  import { useMemo } from 'react';
  import { calculateGhostPosition } from '@/lib/gameLogic/ghost';

  function Scene() {
    useCameraControls();

    const currentBlock = useAtomValue(currentBlockAtom);
    const field = useAtomValue(fieldAtom);

    const ambientLight = useMemo(() => createAmbientLight(), []);
    const directionalLight = useMemo(() => createDirectionalLight(), []);
    const hemisphereLight = useMemo(() => createHemisphereLight(), []);

    const ghostBlock = useMemo(() => {
      if (!currentBlock) return null;
      return calculateGhostPosition(currentBlock, field);
    }, [currentBlock, field]);

    return (
      <>
        <Camera />
        <primitive object={ambientLight} />
        <primitive object={directionalLight} />
        <primitive object={hemisphereLight} />

        <GameField />

        {/* ゴーストブロック */}
        {ghostBlock && <GhostBlock block={ghostBlock} />}

        {/* 現在のブロック */}
        {currentBlock && <Block block={currentBlock} />}

        {/* フィールドに固定されたブロック（後で実装） */}
      </>
    );
  }

  export function GameScene() {
    return (
      <div className="w-full h-screen">
        <Canvas>
          <Scene />
        </Canvas>
      </div>
    );
  }
  ```

**検証**:
```bash
npx tsc --noEmit
```

---

## 8. フィールドブロック表示追加

### 8.1 FieldBlocks コンポーネント追加
- [ ] `GameScene.tsx`内に`FieldBlocks`コンポーネントを追加:
  ```typescript
  function FieldBlocks({ field }: { field: GameField }) {
    const geometry = useMemo(() => createCellGeometry(), []);

    // フィールド内の埋まっているセルを収集
    const occupiedCells: Array<{ x: number; y: number; z: number }> = useMemo(() => {
      const cells = [];
      for (let x = 0; x < FIELD_SIZE.X; x++) {
        for (let y = 0; y < FIELD_SIZE.Y; y++) {
          for (let z = 0; z < FIELD_SIZE.Z; z++) {
            if (field[x][y][z]) {
              cells.push({ x, y, z });
            }
          }
        }
      }
      return cells;
    }, [field]);

    // デフォルトマテリアル（ブロックタイプ不明な固定ブロック用）
    const material = useMemo(
      () =>
        new THREE.MeshStandardMaterial({
          color: '#888888',
          metalness: 0.3,
          roughness: 0.4,
        }),
      []
    );

    return (
      <group>
        {occupiedCells.map((cell, index) => (
          <mesh
            key={index}
            position={[cell.x + 0.5, cell.y + 0.5, cell.z + 0.5]}
            geometry={geometry}
            material={material}
          />
        ))}
      </group>
    );
  }
  ```

- [ ] `Scene`コンポーネント内でFieldBlocksを使用:
  ```typescript
  <FieldBlocks field={field} />
  ```

---

## 9. テストページ更新

### 9.1 app/page.tsx を3D表示対応に
- [ ] `src/app/page.tsx`を更新:
  ```typescript
  'use client';

  import { useEffect } from 'react';
  import { useSetAtom } from 'jotai';
  import { currentBlockAtom } from '@/store';
  import { createBlock } from '@/lib/gameLogic/blockGenerator';
  import { GameScene } from '@/components/Game/GameScene';

  export default function Home() {
    const setCurrentBlock = useSetAtom(currentBlockAtom);

    useEffect(() => {
      // 初期ブロックを設定
      setCurrentBlock(createBlock('I'));
    }, [setCurrentBlock]);

    return (
      <main className="w-full h-screen">
        <GameScene />
      </main>
    );
  }
  ```

**検証**:
```bash
npm run dev
# ブラウザで3Dフィールドとブロックが表示されることを確認
```

---

## 10. パフォーマンス最適化

### 10.1 インスタンシング検討（オプション）
- [ ] 同じ形状のブロックが多数ある場合、インスタンシングを検討
- [ ] `InstancedMesh`の使用を検討（後で実装）

### 10.2 メモリ管理
- [ ] コンポーネントアンマウント時のdispose処理を確認
- [ ] React Three Fiberの自動クリーンアップを確認

### 10.3 レンダリング最適化
- [ ] `useMemo`で重い計算をメモ化
- [ ] 不要な再レンダリングを防ぐ

**検証**:
```bash
# Chrome DevToolsでパフォーマンス測定
# 60 FPSが維持されているか確認
```

---

## 11. カメラリセット機能

### 11.1 カメラリセット関数追加
- [ ] `useCameraControls.ts`にリセット関数を追加:
  ```typescript
  import { useThree } from '@react-three/fiber';
  import { useEffect, useCallback } from 'react';

  export function useCameraControls() {
    const { camera, gl } = useThree();

    const resetCamera = useCallback(() => {
      camera.position.set(
        FIELD_SIZE.X / 2 + 15,
        FIELD_SIZE.Y / 2 + 15,
        FIELD_SIZE.Z / 2 + 10
      );
      camera.lookAt(FIELD_SIZE.X / 2, FIELD_SIZE.Y / 2, FIELD_SIZE.Z / 2);
    }, [camera]);

    useEffect(() => {
      const handleKeyPress = (event: KeyboardEvent) => {
        if (event.key.toLowerCase() === 'c') {
          resetCamera();
        }
      };

      window.addEventListener('keydown', handleKeyPress);
      return () => window.removeEventListener('keydown', handleKeyPress);
    }, [resetCamera]);

    // ... 残りの実装
  }
  ```

---

## Phase 3 完了チェックリスト

### Three.js基本設定
- [x] materials.tsが作成されている
- [x] geometries.tsが作成されている
- [x] lights.tsが作成されている
- [x] すべての関数が動作する

### コンポーネント
- [x] GameField.tsxが作成されている
- [x] Block.tsxが作成されている
- [x] GhostBlock.tsxが作成されている
- [x] Camera.tsxが作成されている
- [x] GameScene.tsxが作成されている

### ゴーストブロック
- [x] ghost.tsが作成されている
- [x] calculateGhostPosition関数が動作する
- [x] ゴーストブロックが表示される

### カメラ制御
- [x] useCameraControls.tsが作成されている
- [x] マウスドラッグでカメラ回転できる
- [x] マウスホイールでズームできる
- [x] Cキーでカメラリセットできる

### 3D表示
- [x] グリッドが表示される
- [x] フィールド境界線が表示される
- [x] ブロックが3D表示される
- [x] ゴーストブロックが半透明で表示される
- [x] ライティングが適切に設定されている

### パフォーマンス
- [x] 60 FPSが維持される
- [x] メモリリークがない
- [x] レンダリングが滑らか

### 動作確認
- [x] TypeScriptエラーがない
- [x] ESLintエラーがない
- [x] `npm run dev`で3D画面が表示される
- [x] カメラ操作がスムーズ

---

## 次のステップ

Phase 3が完了したら、**Phase 4: UI統合・ゲームループ**に進む:
- `docs/tasks/phase4_ui_integration.md`を参照

---

**Phase 3 想定時間**: 6-8時間
**完了日**: 2025-11-14
