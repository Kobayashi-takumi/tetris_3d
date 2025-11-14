# Phase 0: プロジェクト初期化タスク

**目標**: Next.jsプロジェクトのセットアップと開発環境の構築

**想定時間**: 1-2時間

---

## 1. Next.jsプロジェクト作成

### 1.1 プロジェクト初期化
- [ ] `npx create-next-app@latest . --typescript --tailwind --app --no-src --import-alias "@/*"` を実行
- [ ] プロジェクト作成中のプロンプトで以下を選択：
  - TypeScript: Yes
  - ESLint: Yes
  - Tailwind CSS: Yes
  - `src/` directory: No（後で手動作成）
  - App Router: Yes
  - Import alias: `@/*`
- [ ] 作成されたファイル一覧を確認
  - `package.json`
  - `tsconfig.json`
  - `next.config.js`
  - `tailwind.config.ts`
  - `.eslintrc.json`

**検証**:
```bash
ls -la
# package.json, tsconfig.json等が存在することを確認
```

---

## 2. 依存パッケージインストール

### 2.1 Three.js関連パッケージ
- [ ] `npm install three@^0.160.0` を実行
- [ ] `npm install @react-three/fiber@^8.15.0` を実行
- [ ] `npm install @react-three/drei@^9.96.0` を実行
- [ ] `npm install -D @types/three@^0.160.0` を実行

### 2.2 状態管理
- [ ] `npm install jotai@^2.6.0` を実行

### 2.3 開発ツール
- [ ] `npm install -D prettier` を実行
- [ ] `package.json`の依存関係を確認

**検証**:
```bash
npm list three @react-three/fiber @react-three/drei jotai
# すべてのパッケージがインストールされていることを確認
```

---

## 3. ディレクトリ構造セットアップ

### 3.1 srcディレクトリ作成
- [ ] `mkdir -p src/app` を実行
- [ ] `mkdir -p src/components/Game` を実行
- [ ] `mkdir -p src/components/UI` を実行
- [ ] `mkdir -p src/hooks` を実行
- [ ] `mkdir -p src/store/atoms` を実行
- [ ] `mkdir -p src/lib/gameLogic` を実行
- [ ] `mkdir -p src/lib/utils` を実行
- [ ] `mkdir -p src/lib/three` を実行
- [ ] `mkdir -p src/types` を実行

### 3.2 その他ディレクトリ
- [ ] `mkdir -p public` を実行（画像等の静的ファイル用）
- [ ] `mkdir -p tests` を実行（テストファイル用）

**検証**:
```bash
tree src -L 2
# または
find src -type d
# ディレクトリ構造が正しいことを確認
```

---

## 4. 設定ファイル作成

### 4.1 TypeScript設定
- [ ] `tsconfig.json`を編集
  - `paths`に`"@/*": ["./src/*"]`が設定されていることを確認
  - `strict: true`が有効か確認
  - `lib`に`"DOM", "DOM.Iterable", "ES2020"`が含まれるか確認

### 4.2 Next.js設定
- [ ] `next.config.js`を編集
  - `reactStrictMode: true`を追加
  - Three.js用のWebpack設定を追加:
    ```javascript
    webpack: (config) => {
      config.externals = [...(config.externals || []), { canvas: 'canvas' }];
      return config;
    }
    ```

### 4.3 Prettier設定
- [ ] `.prettierrc`ファイルを作成
  ```json
  {
    "semi": true,
    "trailingComma": "es5",
    "singleQuote": true,
    "printWidth": 100,
    "tabWidth": 2,
    "useTabs": false,
    "arrowParens": "always"
  }
  ```

### 4.4 .prettierignoreファイル作成
- [ ] `.prettierignore`ファイルを作成
  ```
  node_modules
  .next
  out
  build
  dist
  ```

### 4.5 .gitignore確認
- [ ] `.gitignore`に以下が含まれていることを確認:
  - `node_modules/`
  - `.next/`
  - `out/`
  - `.env*.local`
  - `.DS_Store`

**検証**:
```bash
cat tsconfig.json | grep "@/\*"
cat next.config.js | grep webpack
cat .prettierrc
```

---

## 5. 基本型定義作成

### 5.1 Position3D型
- [ ] `src/types/game.ts`ファイルを作成
- [ ] Position3D型を定義:
  ```typescript
  export type Position3D = {
    x: number;
    y: number;
    z: number;
  };
  ```

### 5.2 Block型
- [ ] `src/types/block.ts`ファイルを作成
- [ ] BlockType, Block型を定義:
  ```typescript
  export type BlockType = 'I' | 'L' | 'T' | 'O' | 'Z';

  export type Block = {
    type: BlockType;
    position: Position3D;
    rotation: {
      x: number;
      y: number;
      z: number;
    };
    cells: Position3D[];
  };
  ```

### 5.3 GameField型
- [ ] `src/types/field.ts`ファイルを作成
- [ ] GameField型を定義:
  ```typescript
  export type GameField = boolean[][][];
  ```

### 5.4 GameState型
- [ ] `src/types/game.ts`に追加定義:
  ```typescript
  export type GameStatus = 'idle' | 'playing' | 'paused' | 'gameover';

  export type Statistics = {
    linesCleared: number;
    elapsedTime: number;
  };

  export type GameState = {
    status: GameStatus;
    field: GameField;
    currentBlock: Block | null;
    nextBlocks: BlockType[];
    statistics: Statistics;
  };
  ```

**検証**:
```bash
npx tsc --noEmit
# TypeScriptエラーがないことを確認
```

---

## 6. 定数定義作成

### 6.1 定数ファイル作成
- [ ] `src/lib/utils/constants.ts`ファイルを作成
- [ ] フィールドサイズ定数を定義:
  ```typescript
  export const FIELD_SIZE = {
    X: 10,
    Y: 10,
    Z: 20,
  } as const;
  ```

### 6.2 ゲーム設定定数
- [ ] 落下速度等の定数を追加:
  ```typescript
  export const GAME_CONFIG = {
    FALL_INTERVAL: 1000, // 1秒
    FAST_FALL_MULTIPLIER: 5,
  } as const;
  ```

### 6.3 ブロック色定義
- [ ] ブロック別の色を定義:
  ```typescript
  export const BLOCK_COLORS: Record<BlockType, string> = {
    I: '#00CED1', // シアン
    L: '#FFA500', // オレンジ
    T: '#9370DB', // 紫
    O: '#FFD700', // 黄色
    Z: '#DC143C', // 赤
  };
  ```

**検証**:
```bash
cat src/lib/utils/constants.ts
# 定義が正しいことを確認
```

---

## 7. ブロック形状定義作成

### 7.1 ブロック形状ファイル作成
- [ ] `src/lib/utils/blockShapes.ts`ファイルを作成
- [ ] 5種類のブロック形状を定義:
  ```typescript
  import { BlockType, Position3D } from '@/types/block';

  export const BLOCK_SHAPES: Record<BlockType, Position3D[]> = {
    I: [
      { x: 0, y: 0, z: 0 },
      { x: 0, y: 0, z: 1 },
      { x: 0, y: 0, z: 2 },
      { x: 0, y: 0, z: 3 },
    ],
    L: [
      { x: 0, y: 0, z: 0 },
      { x: 0, y: 0, z: 1 },
      { x: 0, y: 0, z: 2 },
      { x: 1, y: 0, z: 0 },
    ],
    T: [
      { x: 0, y: 0, z: 0 },
      { x: 1, y: 0, z: 0 },
      { x: 2, y: 0, z: 0 },
      { x: 1, y: 0, z: 1 },
    ],
    O: [
      { x: 0, y: 0, z: 0 },
      { x: 1, y: 0, z: 0 },
      { x: 0, y: 1, z: 0 },
      { x: 1, y: 1, z: 0 },
      { x: 0, y: 0, z: 1 },
      { x: 1, y: 0, z: 1 },
      { x: 0, y: 1, z: 1 },
      { x: 1, y: 1, z: 1 },
    ],
    Z: [
      { x: 0, y: 0, z: 0 },
      { x: 1, y: 0, z: 0 },
      { x: 1, y: 0, z: 1 },
      { x: 2, y: 0, z: 1 },
    ],
  };
  ```

**検証**:
```bash
npx tsc --noEmit
# TypeScriptエラーがないことを確認
```

---

## 8. 仮のapp/page.tsx作成

### 8.1 既存ファイル移動
- [ ] Next.js作成時のファイルを`src/app/`に移動
  - `app/layout.tsx` → `src/app/layout.tsx`
  - `app/page.tsx` → `src/app/page.tsx`
  - `app/globals.css` → `src/app/globals.css`
  - （`app/`ディレクトリを削除）

### 8.2 page.tsxを簡素化
- [ ] `src/app/page.tsx`を編集して仮の内容に:
  ```typescript
  export default function Home() {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-24">
        <h1 className="text-4xl font-bold">3D Tetris</h1>
        <p className="mt-4 text-xl">プロジェクト初期化完了</p>
      </main>
    );
  }
  ```

### 8.3 layout.tsxのメタデータ更新
- [ ] `src/app/layout.tsx`のメタデータを編集:
  ```typescript
  export const metadata: Metadata = {
    title: '3D Tetris',
    description: '3D Tetris Game built with Next.js and Three.js',
  };
  ```

**検証**:
```bash
cat src/app/page.tsx
# 内容が正しいことを確認
```

---

## 9. package.jsonスクリプト追加

### 9.1 スクリプトセクション確認
- [ ] `package.json`の`scripts`セクションに以下が含まれるか確認:
  ```json
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "format": "prettier --write \"src/**/*.{ts,tsx,js,jsx,json,css,md}\""
  }
  ```

**検証**:
```bash
npm run lint
npm run format
# エラーがないことを確認
```

---

## 10. 開発環境確認

### 10.1 TypeScriptコンパイル確認
- [ ] `npx tsc --noEmit`を実行
- [ ] エラーがないことを確認

### 10.2 ESLint確認
- [ ] `npm run lint`を実行
- [ ] エラーがないことを確認

### 10.3 ビルド確認
- [ ] `npm run build`を実行
- [ ] ビルドが成功することを確認

### 10.4 開発サーバー起動
- [ ] `npm run dev`を実行
- [ ] `http://localhost:3000`にアクセス
- [ ] "3D Tetris" と "プロジェクト初期化完了" が表示されることを確認

**検証**:
```bash
# ターミナルで確認
npm run dev
# ブラウザで http://localhost:3000 を開く
```

---

## 11. Git初期化（オプション）

### 11.1 Gitリポジトリ初期化
- [ ] `git init`を実行（まだの場合）
- [ ] `git add .`を実行
- [ ] `git commit -m "Initial commit: Phase 0 completed"`を実行

**検証**:
```bash
git status
# "nothing to commit, working tree clean" が表示されることを確認
```

---

## Phase 0 完了チェックリスト

### 必須項目
- [x] Next.jsプロジェクトが作成されている
- [x] すべての依存パッケージがインストールされている
- [x] ディレクトリ構造が正しくセットアップされている
- [x] 設定ファイルがすべて配置されている
- [x] 基本型定義が作成されている
- [x] 定数・ブロック形状定義が作成されている
- [x] `npm run dev`で開発サーバーが起動する
- [x] TypeScriptエラーがない
- [x] ESLintエラーがない
- [x] `npm run build`が成功する

### 確認事項
- [x] ブラウザで`http://localhost:3000`にアクセスできる
- [x] "3D Tetris"が表示される
- [x] コンソールにエラーがない

---

## 次のステップ

Phase 0が完了したら、**Phase 1: 基盤構築**に進む:
- `docs/tasks/phase1_foundation.md`を参照

---

**Phase 0 想定時間**: 1-2時間
**完了日**: 2025-11-14 ✅
