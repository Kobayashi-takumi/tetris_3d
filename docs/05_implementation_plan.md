# 実装計画書

## 1. 基本情報

- **プロジェクト名**: 3D Tetris Game
- **文書種別**: 実装計画・初期化戦略
- **作成日**: 2025-11-14
- **バージョン**: v1.0.0

---

## 2. プロジェクト初期化戦略

### 2.1 初期化の全体フロー

```mermaid
graph TD
    A[プロジェクト初期化開始] --> B[Next.js プロジェクト作成]
    B --> C[依存パッケージインストール]
    C --> D[プロジェクト構造セットアップ]
    D --> E[設定ファイル作成]
    E --> F[基本型定義作成]
    F --> G[開発環境確認]
    G --> H[初期化完了]

    style A fill:#4a90e2,color:#ffffff
    style H fill:#2ecc71,color:#ffffff
```

### 2.2 Next.js プロジェクト作成コマンド

```bash
npx create-next-app@latest . --typescript --tailwind --app --no-src --import-alias "@/*"
```

**オプション説明**:
- `--typescript`: TypeScript使用
- `--tailwind`: Tailwind CSS組み込み
- `--app`: App Router使用
- `--no-src`: `src/`ディレクトリ不使用（後で手動作成）
- `--import-alias "@/*"`: パスエイリアス設定

### 2.3 必須依存パッケージ

#### コア依存関係

```json
{
  "dependencies": {
    "next": "^14.2.0",
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "typescript": "^5.4.0",

    "three": "^0.160.0",
    "@react-three/fiber": "^8.15.0",
    "@react-three/drei": "^9.96.0",

    "jotai": "^2.6.0",

    "tailwindcss": "^3.4.0"
  },
  "devDependencies": {
    "@types/node": "^20.11.0",
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "@types/three": "^0.160.0",

    "eslint": "^8.56.0",
    "eslint-config-next": "^14.2.0",
    "prettier": "^3.2.0",

    "jest": "^29.7.0",
    "@testing-library/react": "^14.1.0",
    "@testing-library/jest-dom": "^6.2.0"
  }
}
```

#### インストールコマンド

```bash
# Three.js関連
npm install three@^0.160.0 @react-three/fiber@^8.15.0 @react-three/drei@^9.96.0

# 状態管理
npm install jotai@^2.6.0

# 型定義
npm install -D @types/three@^0.160.0

# テスト関連
npm install -D jest @testing-library/react @testing-library/jest-dom

# コード品質
npm install -D prettier
```

---

## 3. プロジェクト構造セットアップ

### 3.1 ディレクトリ構造

```
tetris_3d/
├── src/                           # ソースコード（手動作成）
│   ├── app/                       # Next.js App Router
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   │
│   ├── components/                # Reactコンポーネント
│   │   ├── Game/
│   │   │   ├── GameContainer.tsx
│   │   │   ├── GameScene.tsx
│   │   │   ├── GameField.tsx
│   │   │   ├── Block.tsx
│   │   │   ├── GhostBlock.tsx
│   │   │   └── Camera.tsx
│   │   │
│   │   └── UI/
│   │       ├── Header.tsx
│   │       ├── Statistics.tsx
│   │       ├── NextBlocks.tsx
│   │       ├── Controls.tsx
│   │       ├── GameOverScreen.tsx
│   │       └── PauseScreen.tsx
│   │
│   ├── hooks/                     # カスタムフック
│   │   ├── useGameLoop.ts
│   │   ├── useKeyboard.ts
│   │   ├── useCameraControls.ts
│   │   └── useGameLogic.ts
│   │
│   ├── store/                     # Jotai状態管理
│   │   ├── atoms/
│   │   │   ├── gameState.ts
│   │   │   ├── field.ts
│   │   │   ├── currentBlock.ts
│   │   │   ├── nextBlocks.ts
│   │   │   └── statistics.ts
│   │   └── index.ts
│   │
│   ├── lib/                       # ビジネスロジック
│   │   ├── gameLogic/
│   │   │   ├── blockGenerator.ts
│   │   │   ├── blockMovement.ts
│   │   │   ├── collision.ts
│   │   │   ├── lineClear.ts
│   │   │   └── gameOver.ts
│   │   │
│   │   ├── utils/
│   │   │   ├── constants.ts
│   │   │   ├── blockShapes.ts
│   │   │   ├── rotation.ts
│   │   │   └── validators.ts
│   │   │
│   │   └── three/
│   │       ├── materials.ts
│   │       ├── geometries.ts
│   │       └── lights.ts
│   │
│   └── types/                     # TypeScript型定義
│       ├── game.ts
│       ├── block.ts
│       └── field.ts
│
├── public/                        # 静的ファイル
├── docs/                          # ドキュメント（既存）
├── tests/                         # テストファイル（後で作成）
│
├── .gitignore
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.ts
├── postcss.config.js
├── .eslintrc.json
├── .prettierrc
└── README.md
```

### 3.2 ディレクトリ作成コマンド

```bash
mkdir -p src/app
mkdir -p src/components/Game
mkdir -p src/components/UI
mkdir -p src/hooks
mkdir -p src/store/atoms
mkdir -p src/lib/gameLogic
mkdir -p src/lib/utils
mkdir -p src/lib/three
mkdir -p src/types
mkdir -p public
mkdir -p tests
```

---

## 4. 設定ファイル設計

### 4.1 TypeScript設定（tsconfig.json）

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "jsx": "preserve",
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "allowJs": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "isolatedModules": true,
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

### 4.2 Next.js設定（next.config.js）

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Three.jsのためのWebpack設定
  webpack: (config) => {
    config.externals = [...(config.externals || []), { canvas: 'canvas' }];
    return config;
  },

  // パフォーマンス最適化
  experimental: {
    optimizeCss: true,
  },

  // CSP設定（セキュリティ）
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: "default-src 'self'; script-src 'self' 'unsafe-eval'; style-src 'self' 'unsafe-inline';",
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
```

### 4.3 ESLint設定（.eslintrc.json）

```json
{
  "extends": ["next/core-web-vitals", "prettier"],
  "rules": {
    "no-console": ["warn", { "allow": ["warn", "error"] }],
    "prefer-const": "error",
    "@typescript-eslint/no-unused-vars": ["error", { "argsIgnorePattern": "^_" }]
  }
}
```

### 4.4 Prettier設定（.prettierrc）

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

### 4.5 Git設定（.gitignore）

```
# dependencies
/node_modules
/.pnp
.pnp.js

# testing
/coverage

# next.js
/.next/
/out/

# production
/build

# misc
.DS_Store
*.pem

# debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# local env files
.env*.local

# vercel
.vercel

# typescript
*.tsbuildinfo
next-env.d.ts

# IDE
.vscode/
.idea/
*.swp
*.swo
```

---

## 5. 実装アプローチ（段階的開発）

### 5.1 実装フェーズ全体像

```mermaid
graph LR
    A[Phase 0<br/>初期化] --> B[Phase 1<br/>基盤構築]
    B --> C[Phase 2<br/>コアロジック]
    C --> D[Phase 3<br/>3D描画]
    D --> E[Phase 4<br/>UI統合]
    E --> F[Phase 5<br/>仕上げ]

    style A fill:#95a5a6,color:#ffffff
    style B fill:#3498db,color:#ffffff
    style C fill:#9b59b6,color:#ffffff
    style D fill:#e74c3c,color:#ffffff
    style E fill:#f39c12,color:#ffffff
    style F fill:#2ecc71,color:#ffffff
```

---

## 6. Phase 0: プロジェクト初期化（準備フェーズ）

### 6.1 実施内容

```mermaid
graph TD
    A[Phase 0開始] --> B[Next.jsプロジェクト作成]
    B --> C[依存パッケージインストール]
    C --> D[ディレクトリ構造作成]
    D --> E[設定ファイル配置]
    E --> F[基本型定義作成]
    F --> G[開発サーバー起動確認]
    G --> H[Phase 0完了]

    style A fill:#95a5a6,color:#ffffff
    style H fill:#2ecc71,color:#ffffff
```

### 6.2 成果物

- ✅ プロジェクト初期化完了
- ✅ すべての設定ファイル配置
- ✅ ディレクトリ構造確立
- ✅ 基本型定義（types/）
- ✅ 定数定義（lib/utils/constants.ts）
- ✅ ブロック形状定義（lib/utils/blockShapes.ts）

### 6.3 検証項目

```bash
# 開発サーバー起動確認
npm run dev

# TypeScriptコンパイル確認
npm run build

# ESLint確認
npm run lint
```

---

## 7. Phase 1: 基盤構築（型定義・状態管理）

### 7.1 実装順序

```mermaid
graph TD
    A[Phase 1開始] --> B[1. TypeScript型定義]
    B --> C[2. 定数定義]
    C --> D[3. ブロック形状定義]
    D --> E[4. Jotai Atoms作成]
    E --> F[5. 基本Hooks作成]
    F --> G[Phase 1完了]

    style A fill:#3498db,color:#ffffff
    style G fill:#2ecc71,color:#ffffff
```

### 7.2 実装ファイル一覧

#### 1. TypeScript型定義（優先度: 最高）

| ファイル | 内容 | 依存関係 |
|---------|------|---------|
| `types/game.ts` | GameStatus, GameState型 | なし |
| `types/block.ts` | BlockType, Block, Position3D型 | なし |
| `types/field.ts` | GameField型 | Position3D |

#### 2. 定数定義（優先度: 最高）

| ファイル | 内容 |
|---------|------|
| `lib/utils/constants.ts` | フィールドサイズ、落下速度、色定義等 |

#### 3. ブロック形状定義（優先度: 高）

| ファイル | 内容 |
|---------|------|
| `lib/utils/blockShapes.ts` | 5種類のブロック形状データ |

#### 4. Jotai Atoms（優先度: 高）

| ファイル | 内容 |
|---------|------|
| `store/atoms/gameState.ts` | statusAtom |
| `store/atoms/field.ts` | fieldAtom |
| `store/atoms/currentBlock.ts` | currentBlockAtom |
| `store/atoms/nextBlocks.ts` | nextBlocksAtom |
| `store/atoms/statistics.ts` | statisticsAtom |
| `store/index.ts` | すべてのatomをエクスポート |

#### 5. 基本Hooks（優先度: 中）

| ファイル | 内容 |
|---------|------|
| `hooks/useKeyboard.ts` | キーボード入力管理 |

### 7.3 成果物

- ✅ 完全な型定義システム
- ✅ 定数・形状データ
- ✅ Jotai状態管理基盤
- ✅ 基本的なカスタムフック

---

## 8. Phase 2: コアゲームロジック実装

### 8.1 実装順序

```mermaid
graph TD
    A[Phase 2開始] --> B[1. ブロック生成ロジック]
    B --> C[2. 衝突判定ロジック]
    C --> D[3. ブロック移動・回転ロジック]
    D --> E[4. ライン消去ロジック]
    E --> F[5. ゲームオーバー判定]
    F --> G[6. ユニットテスト]
    G --> H[Phase 2完了]

    style A fill:#9b59b6,color:#ffffff
    style G fill:#f39c12,color:#ffffff
    style H fill:#2ecc71,color:#ffffff
```

### 8.2 実装ファイル一覧

| 順序 | ファイル | 内容 | 依存関係 |
|-----|---------|------|---------|
| 1 | `lib/gameLogic/blockGenerator.ts` | ブロック生成、ランダム選択 | blockShapes |
| 2 | `lib/gameLogic/collision.ts` | 衝突判定（壁、床、既存ブロック） | types, constants |
| 3 | `lib/utils/rotation.ts` | 回転行列計算 | types |
| 4 | `lib/gameLogic/blockMovement.ts` | 移動・回転処理 | collision, rotation |
| 5 | `lib/gameLogic/lineClear.ts` | ライン消去・ブロック落下 | types |
| 6 | `lib/gameLogic/gameOver.ts` | ゲームオーバー判定 | collision |

### 8.3 テスト戦略

各ロジック関数に対してユニットテストを作成:

```typescript
// tests/gameLogic/collision.test.ts
describe('collision detection', () => {
  test('detects wall collision', () => { /* ... */ });
  test('detects floor collision', () => { /* ... */ });
  test('detects block collision', () => { /* ... */ });
});
```

### 8.4 成果物

- ✅ すべてのゲームロジック関数
- ✅ 各関数のユニットテスト（カバレッジ90%+）
- ✅ ロジックの動作検証完了

---

## 9. Phase 3: 3D描画実装（Three.js統合）

### 9.1 実装順序

```mermaid
graph TD
    A[Phase 3開始] --> B[1. Three.js基本セットアップ]
    B --> C[2. GameSceneコンポーネント]
    C --> D[3. GameFieldコンポーネント]
    D --> E[4. Blockコンポーネント]
    E --> F[5. ライト・マテリアル]
    F --> G[6. カメラ制御]
    G --> H[7. ゴーストブロック]
    H --> I[Phase 3完了]

    style A fill:#e74c3c,color:#ffffff
    style I fill:#2ecc71,color:#ffffff
```

### 9.2 実装ファイル一覧

| 順序 | ファイル | 内容 | 依存関係 |
|-----|---------|------|---------|
| 1 | `lib/three/materials.ts` | ブロック用マテリアル定義 | constants（色） |
| 2 | `lib/three/geometries.ts` | 基本ジオメトリ定義 | なし |
| 3 | `lib/three/lights.ts` | ライト設定関数 | なし |
| 4 | `components/Game/GameScene.tsx` | Three.jsシーン全体管理 | R3F |
| 5 | `components/Game/GameField.tsx` | グリッド・境界表示 | R3F, drei |
| 6 | `components/Game/Block.tsx` | ブロック3D表示 | R3F, atoms |
| 7 | `components/Game/Camera.tsx` | カメラ設定 | R3F |
| 8 | `hooks/useCameraControls.ts` | カメラ制御フック | R3F |
| 9 | `components/Game/GhostBlock.tsx` | ゴーストブロック表示 | R3F, atoms |

### 9.3 実装の重要ポイント

#### Three.jsパフォーマンス最適化
- インスタンシングで同一ブロック描画
- `useMemo`で重い計算をメモ化
- 不要なオブジェクトは`dispose()`で解放

#### React Three Fiberのベストプラクティス
```typescript
// 良い例: Canvasの外でJotai atomを使用
function GameContainer() {
  return (
    <Canvas>
      <GameScene />
    </Canvas>
  );
}

// GameScene内でuseAtomValue使用
function GameScene() {
  const field = useAtomValue(fieldAtom);
  const currentBlock = useAtomValue(currentBlockAtom);
  // ...
}
```

### 9.4 成果物

- ✅ 3Dゲームフィールド表示
- ✅ ブロック3D描画
- ✅ カメラ操作機能
- ✅ ゴーストブロック表示
- ✅ 60 FPS維持確認

---

## 10. Phase 4: UI統合・ゲームループ

### 10.1 実装順序

```mermaid
graph TD
    A[Phase 4開始] --> B[1. UIコンポーネント作成]
    B --> C[2. ゲームループ実装]
    C --> D[3. ゲームロジック統合]
    D --> E[4. キーボード操作統合]
    E --> F[5. GameContainer統合]
    F --> G[6. ページ作成]
    G --> H[Phase 4完了]

    style A fill:#f39c12,color:#ffffff
    style H fill:#2ecc71,color:#ffffff
```

### 10.2 実装ファイル一覧

| 順序 | ファイル | 内容 |
|-----|---------|------|
| 1 | `components/UI/Header.tsx` | タイトル・ボタン |
| 2 | `components/UI/Statistics.tsx` | 統計情報表示 |
| 3 | `components/UI/NextBlocks.tsx` | Next 3個表示 |
| 4 | `components/UI/Controls.tsx` | 操作説明 |
| 5 | `components/UI/PauseScreen.tsx` | 一時停止画面 |
| 6 | `components/UI/GameOverScreen.tsx` | ゲームオーバー画面 |
| 7 | `hooks/useGameLoop.ts` | ゲームループフック |
| 8 | `hooks/useGameLogic.ts` | ゲームロジック統合フック |
| 9 | `components/Game/GameContainer.tsx` | 全体コンテナ |
| 10 | `app/page.tsx` | メインページ |
| 11 | `app/layout.tsx` | ルートレイアウト |
| 12 | `app/globals.css` | グローバルスタイル |

### 10.3 ゲームループ設計

```typescript
// hooks/useGameLoop.ts
export function useGameLoop() {
  const status = useAtomValue(statusAtom);
  const [, setCurrentBlock] = useAtom(currentBlockAtom);

  useEffect(() => {
    if (status !== 'playing') return;

    const interval = setInterval(() => {
      // ブロック自動落下処理
      setCurrentBlock((prev) => {
        if (!prev) return prev;
        const moved = moveBlock(prev, 'z-');
        // 衝突判定など
        return moved;
      });
    }, 1000); // 1秒ごと

    return () => clearInterval(interval);
  }, [status]);
}
```

### 10.4 成果物

- ✅ すべてのUIコンポーネント
- ✅ ゲームループ動作
- ✅ キーボード操作完全動作
- ✅ ゲーム全体フロー完成

---

## 11. Phase 5: 仕上げ・最適化・テスト

### 11.1 実施内容

```mermaid
graph TD
    A[Phase 5開始] --> B[1. バグ修正]
    B --> C[2. パフォーマンス最適化]
    C --> D[3. UI/UX改善]
    D --> E[4. 統合テスト]
    E --> F[5. ブラウザ互換性確認]
    F --> G[6. ドキュメント最終化]
    G --> H[Phase 5完了<br/>リリース準備完了]

    style A fill:#2ecc71,color:#ffffff
    style H fill:#27ae60,color:#ffffff
```

### 11.2 チェックリスト

#### バグ修正
- [ ] すべてのコンソールエラー解消
- [ ] エッジケースのバグ修正（回転時の挙動等）
- [ ] メモリリークチェック

#### パフォーマンス最適化
- [ ] 60 FPS安定維持確認
- [ ] Chrome DevTools Performanceで分析
- [ ] React Developer Toolsでレンダリング最適化確認
- [ ] バンドルサイズ最適化

#### UI/UX改善
- [ ] レスポンシブデザイン調整
- [ ] アニメーション改善
- [ ] エラーメッセージの改善
- [ ] ローディング状態の追加

#### テスト
- [ ] 統合テスト実施
- [ ] E2Eテスト（可能であれば）
- [ ] ブラウザ互換性テスト（Chrome, Firefox, Safari, Edge）

#### ドキュメント
- [ ] README.md更新
- [ ] インラインコメント追加
- [ ] APIドキュメント生成（TSDoc）

### 11.3 成果物

- ✅ プロダクションレディなアプリケーション
- ✅ すべてのテスト通過
- ✅ パフォーマンス要件達成
- ✅ 完全なドキュメント

---

## 12. 実装優先順位マトリクス

### 12.1 機能別優先度

| 機能 | 優先度 | Phase | 理由 |
|------|--------|-------|------|
| 型定義・定数 | P0（最高） | 1 | すべての基盤 |
| 状態管理（Jotai） | P0（最高） | 1 | データフロー基盤 |
| ブロック生成 | P0（最高） | 2 | コア機能 |
| 衝突判定 | P0（最高） | 2 | コア機能 |
| 移動・回転 | P0（最高） | 2 | コア機能 |
| ライン消去 | P0（最高） | 2 | コア機能 |
| 3D描画基盤 | P0（最高） | 3 | 視覚化必須 |
| ゲームループ | P0（最高） | 4 | ゲーム進行必須 |
| キーボード操作 | P0（最高） | 4 | 操作必須 |
| Next表示 | P1（高） | 4 | ゲーム体験向上 |
| 統計表示 | P1（高） | 4 | ゲーム体験向上 |
| ゴーストブロック | P1（高） | 3 | UX向上 |
| カメラ操作 | P1（高） | 3 | 3D体験向上 |
| 一時停止機能 | P2（中） | 4 | 利便性 |
| 操作説明UI | P2（中） | 4 | アクセシビリティ |
| アニメーション | P3（低） | 5 | 視覚的洗練 |

### 12.2 依存関係グラフ

```mermaid
graph TD
    A[型定義] --> B[定数・ブロック形状]
    A --> C[Jotai Atoms]
    B --> D[ブロック生成]
    B --> E[衝突判定]
    C --> F[ゲームロジック]
    D --> F
    E --> F
    F --> G[3D描画]
    F --> H[ゲームループ]
    G --> I[UI統合]
    H --> I
    I --> J[最終調整]

    style A fill:#e74c3c,color:#ffffff
    style C fill:#e74c3c,color:#ffffff
    style F fill:#f39c12,color:#ffffff
    style I fill:#3498db,color:#ffffff
    style J fill:#2ecc71,color:#ffffff
```

---

## 13. リスク管理

### 13.1 技術的リスク

| リスク | 影響度 | 対策 |
|--------|--------|------|
| Three.jsパフォーマンス問題 | 高 | 早期プロトタイプで検証、インスタンシング活用 |
| 3D回転計算の複雑さ | 中 | シンプルな回転ロジック、ユニットテスト充実 |
| React再レンダリング過多 | 中 | useMemo/useCallback活用、Jotai最適化 |
| ブラウザ互換性問題 | 低 | WebGL対応確認、ポリフィル使用 |

### 13.2 スケジュール的リスク

| リスク | 影響度 | 対策 |
|--------|--------|------|
| 見積もり超過 | 中 | 段階的リリース、MVP優先 |
| 仕様変更 | 低 | 要件定義書に基づく実装、変更管理 |

---

## 14. 開発環境セットアップ手順（まとめ）

### 14.1 初期化コマンド一覧

```bash
# 1. Next.jsプロジェクト作成
npx create-next-app@latest . --typescript --tailwind --app --no-src --import-alias "@/*"

# 2. 依存パッケージインストール
npm install three@^0.160.0 @react-three/fiber@^8.15.0 @react-three/drei@^9.96.0 jotai@^2.6.0
npm install -D @types/three@^0.160.0 prettier

# 3. ディレクトリ構造作成
mkdir -p src/{app,components/{Game,UI},hooks,store/atoms,lib/{gameLogic,utils,three},types}

# 4. 開発サーバー起動
npm run dev
```

### 14.2 初回確認項目

```bash
# TypeScriptコンパイル確認
npx tsc --noEmit

# ESLint確認
npm run lint

# ビルド確認
npm run build

# 開発サーバー起動
npm run dev
# → http://localhost:3000 でアクセス確認
```

---

## 15. 次のステップ

### Phase 0実行後の確認事項

1. ✅ `npm run dev`でサーバーが起動する
2. ✅ TypeScriptのエラーがない
3. ✅ すべての設定ファイルが正しく配置されている
4. ✅ ディレクトリ構造が整っている

### Phase 1への移行条件

- すべての設定ファイルが動作確認済み
- TypeScript型システムが正しく動作
- 開発環境が安定稼働

---

## 16. 参照ドキュメント

- [要件定義書](./01_requirements_definition.md)
- [技術仕様書](./02_technical_specification.md)
- [ゲームデザイン仕様書](./03_game_design.md)
- [アーキテクチャ設計書](./04_architecture.md)

---

**文書ステータス**: 承認待ち
**次のアクション**: Phase 0（プロジェクト初期化）の実行
