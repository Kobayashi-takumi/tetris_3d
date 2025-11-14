# システムアーキテクチャ設計書

## 1. 基本情報

- **システム名**: 3D Tetris Game
- **文書種別**: アーキテクチャ設計書
- **作成日**: 2025-11-14
- **バージョン**: v1.0.0

---

## 2. アーキテクチャ概要

### 2.1 全体構成

```mermaid
graph TB
    subgraph "ブラウザ環境"
        subgraph "Next.js App Router"
            A[app/page.tsx<br/>メインページ]
        end

        subgraph "Presentation Layer"
            B[GameContainer<br/>ゲーム全体コンテナ]
            C[GameScene<br/>Three.jsシーン]
            D[UI Components<br/>統計・Next表示]
        end

        subgraph "Business Logic Layer"
            E[Game Logic<br/>ゲームルール]
            F[Collision Detection<br/>衝突判定]
            G[Line Clear<br/>ライン消去]
        end

        subgraph "State Management"
            H[Jotai Atoms<br/>状態管理]
        end

        subgraph "Infrastructure Layer"
            I[Input Handler<br/>キーボード・マウス]
            J[Game Loop<br/>アニメーションループ]
            K[Three.js Renderer<br/>3D描画]
        end
    end

    A --> B
    B --> C
    B --> D
    C --> K
    D --> H
    E --> H
    F --> E
    G --> E
    I --> E
    J --> E
    K --> C
    H --> C
```

### 2.2 レイヤー構成

```mermaid
graph LR
    A[Presentation<br/>UI/3D表示] --> B[Business Logic<br/>ゲームロジック]
    B --> C[State Management<br/>Jotai]
    B --> D[Infrastructure<br/>入力・描画]
```

---

## 3. コンポーネントアーキテクチャ

### 3.1 ディレクトリ構造

```
tetris_3d/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # ルートレイアウト
│   │   ├── page.tsx                # メインページ（ゲーム画面）
│   │   └── globals.css             # グローバルスタイル
│   │
│   ├── components/
│   │   ├── Game/
│   │   │   ├── GameContainer.tsx   # ゲーム全体コンテナ
│   │   │   ├── GameScene.tsx       # Three.jsシーン管理
│   │   │   ├── GameField.tsx       # ゲームフィールド（グリッド）
│   │   │   ├── Block.tsx           # ブロックコンポーネント
│   │   │   ├── GhostBlock.tsx      # ゴーストブロック
│   │   │   └── Camera.tsx          # カメラ設定
│   │   │
│   │   └── UI/
│   │       ├── Header.tsx          # ヘッダー
│   │       ├── Statistics.tsx      # 統計情報表示
│   │       ├── NextBlocks.tsx      # Next表示
│   │       ├── Controls.tsx        # 操作説明
│   │       ├── GameOverScreen.tsx  # ゲームオーバー画面
│   │       └── PauseScreen.tsx     # 一時停止画面
│   │
│   ├── hooks/
│   │   ├── useGameLoop.ts          # ゲームループカスタムフック
│   │   ├── useKeyboard.ts          # キーボード入力フック
│   │   ├── useCameraControls.ts    # カメラ制御フック
│   │   └── useGameLogic.ts         # ゲームロジックフック
│   │
│   ├── store/
│   │   ├── atoms/
│   │   │   ├── gameState.ts        # ゲーム状態atom
│   │   │   ├── field.ts            # フィールドatom
│   │   │   ├── currentBlock.ts     # 現在ブロックatom
│   │   │   ├── nextBlocks.ts       # Nextブロックatom
│   │   │   └── statistics.ts       # 統計atom
│   │   └── index.ts                # atomエクスポート
│   │
│   ├── lib/
│   │   ├── gameLogic/
│   │   │   ├── blockGenerator.ts   # ブロック生成
│   │   │   ├── blockMovement.ts    # ブロック移動・回転
│   │   │   ├── collision.ts        # 衝突判定
│   │   │   ├── lineClear.ts        # ライン消去
│   │   │   └── gameOver.ts         # ゲームオーバー判定
│   │   │
│   │   ├── utils/
│   │   │   ├── constants.ts        # 定数定義
│   │   │   ├── blockShapes.ts      # ブロック形状定義
│   │   │   ├── rotation.ts         # 回転計算
│   │   │   └── validators.ts       # バリデーション
│   │   │
│   │   └── three/
│   │       ├── materials.ts        # マテリアル定義
│   │       ├── geometries.ts       # ジオメトリ定義
│   │       └── lights.ts           # ライト設定
│   │
│   └── types/
│       ├── game.ts                 # ゲーム型定義
│       ├── block.ts                # ブロック型定義
│       └── field.ts                # フィールド型定義
│
├── public/
│   └── (将来的に画像・音声ファイル)
│
├── docs/
│   ├── 01_requirements_definition.md
│   ├── 02_technical_specification.md
│   ├── 03_game_design.md
│   └── 04_architecture.md
│
├── package.json
├── tsconfig.json
├── next.config.js
└── README.md
```

### 3.2 コンポーネント依存関係

```mermaid
graph TD
    A[page.tsx] --> B[GameContainer]
    B --> C[GameScene]
    B --> D[Header]
    B --> E[Statistics]
    B --> F[NextBlocks]
    B --> G[Controls]

    C --> H[GameField]
    C --> I[Block]
    C --> J[GhostBlock]
    C --> K[Camera]

    B --> L[useGameLogic]
    B --> M[useKeyboard]
    C --> N[useCameraControls]

    L --> O[gameState atoms]
    L --> P[Game Logic Functions]

    P --> Q[blockGenerator]
    P --> R[blockMovement]
    P --> S[collision]
    P --> T[lineClear]
```

---

## 4. データフローアーキテクチャ

### 4.1 状態管理フロー（Jotai）

```mermaid
graph TB
    subgraph "Atoms（単一責任）"
        A1[statusAtom<br/>GameStatus]
        A2[fieldAtom<br/>GameField]
        A3[currentBlockAtom<br/>Block]
        A4[nextBlocksAtom<br/>BlockType[]]
        A5[statisticsAtom<br/>Statistics]
    end

    subgraph "Derived Atoms（派生状態）"
        D1[ghostBlockAtom<br/>計算されたゴースト位置]
        D2[canMoveAtom<br/>移動可否判定]
    end

    subgraph "Actions（状態更新）"
        AC1[moveBlockAction]
        AC2[rotateBlockAction]
        AC3[clearLinesAction]
        AC4[startGameAction]
    end

    subgraph "Components"
        C1[GameScene]
        C2[Statistics]
        C3[NextBlocks]
    end

    A3 --> D1
    A2 --> D1
    A3 --> D2
    A2 --> D2

    AC1 --> A3
    AC2 --> A3
    AC3 --> A2
    AC3 --> A5
    AC4 --> A1

    D1 --> C1
    A5 --> C2
    A4 --> C3
```

### 4.2 ゲームループフロー

```mermaid
sequenceDiagram
    participant RAF as requestAnimationFrame
    participant GL as Game Loop
    participant Logic as Game Logic
    participant State as Jotai Store
    participant R3F as React Three Fiber

    RAF->>GL: フレームごとに呼び出し
    GL->>State: statusをチェック

    alt status = playing
        GL->>Logic: 経過時間チェック

        alt 落下タイミング
            Logic->>State: currentBlockのZ座標-1
            Logic->>Logic: 衝突判定

            alt 衝突あり
                Logic->>State: ブロック固定（fieldに追加）
                Logic->>Logic: ライン消去チェック
                Logic->>State: 新ブロック生成
            end
        end

        GL->>R3F: シーンレンダリング
    end

    RAF->>GL: 次フレーム
```

### 4.3 入力処理フロー

```mermaid
sequenceDiagram
    participant User as ユーザー
    participant KB as Keyboard Handler
    participant Logic as Game Logic
    participant State as Jotai Store
    participant UI as UI/3D

    User->>KB: キー押下（例: D）
    KB->>Logic: moveBlock('x+')
    Logic->>State: currentBlockAtomを取得
    Logic->>Logic: 移動後座標計算
    Logic->>Logic: 衝突判定

    alt 衝突なし
        Logic->>State: currentBlockAtom更新
        State->>UI: 再レンダリング
        UI->>User: ブロック移動表示
    else 衝突あり
        Logic->>User: 無効な操作（何もしない）
    end
```

---

## 5. モジュール設計

### 5.1 ゲームロジックモジュール

```mermaid
classDiagram
    class BlockGenerator {
        +generateRandomBlock() BlockType
        +createBlock(type: BlockType) Block
        +getNextBlocks(count: number) BlockType[]
    }

    class BlockMovement {
        +moveBlock(block: Block, direction: Direction) Block
        +rotateBlock(block: Block, axis: Axis, clockwise: boolean) Block
        +getAbsoluteCells(block: Block) Position3D[]
    }

    class Collision {
        +checkCollision(block: Block, field: GameField) boolean
        +isInBounds(position: Position3D) boolean
        +isFieldOccupied(position: Position3D, field: GameField) boolean
    }

    class LineClear {
        +checkLines(field: GameField) number[]
        +clearLines(field: GameField, lines: number[]) GameField
        +dropBlocks(field: GameField, clearedZ: number[]) GameField
    }

    class GameOver {
        +checkGameOver(block: Block, field: GameField) boolean
    }

    BlockMovement --> Collision : uses
    LineClear --> Collision : uses
    GameOver --> Collision : uses
```

### 5.2 Three.js統合モジュール

```mermaid
classDiagram
    class GameScene {
        -scene: Scene
        -camera: PerspectiveCamera
        -renderer: WebGLRenderer
        +initialize()
        +render()
        +dispose()
    }

    class GameField {
        -gridHelper: GridHelper
        -boundaries: Line
        +create()
        +update(field: GameField)
    }

    class BlockRenderer {
        -geometry: BoxGeometry
        -materials: Material[]
        +renderBlock(block: Block)
        +renderGhost(block: Block)
    }

    class CameraController {
        -controls: OrbitControls
        +setupControls()
        +update()
        +reset()
    }

    GameScene --> GameField : contains
    GameScene --> BlockRenderer : contains
    GameScene --> CameraController : contains
```

---

## 6. 技術スタック詳細

### 6.1 フロントエンド

```mermaid
graph TB
    A[Next.js 14+] --> B[React 18+]
    A --> C[TypeScript 5+]
    B --> D[React Three Fiber]
    D --> E[Three.js]
    B --> F[Jotai]
    A --> G[Tailwind CSS]

    style A fill:#000000,color:#ffffff
    style D fill:#000000,color:#ffffff
    style F fill:#000000,color:#ffffff
```

| 技術 | バージョン | 用途 |
|------|-----------|------|
| Next.js | 14.x | フレームワーク、App Router |
| React | 18.x | UIライブラリ |
| TypeScript | 5.x | 型安全性 |
| Three.js | 0.160+ | 3Dレンダリング |
| React Three Fiber | 8.x | React用Three.jsラッパー |
| @react-three/drei | 9.x | 便利なR3Fヘルパー |
| Jotai | 2.x | 状態管理 |
| Tailwind CSS | 3.x | スタイリング |

### 6.2 開発ツール

| ツール | 用途 |
|--------|------|
| ESLint | コードリンティング |
| Prettier | コードフォーマット |
| Jest | ユニットテスト |
| React Testing Library | コンポーネントテスト |
| Storybook（検討中） | コンポーネントカタログ |

---

## 7. パフォーマンス最適化戦略

### 7.1 レンダリング最適化

```mermaid
graph TD
    A[最適化戦略] --> B[React最適化]
    A --> C[Three.js最適化]

    B --> B1[useMemo<br/>重い計算のメモ化]
    B --> B2[useCallback<br/>関数参照の安定化]
    B --> B3[React.memo<br/>コンポーネントメモ化]

    C --> C1[インスタンシング<br/>同一ブロック描画]
    C --> C2[Frustum Culling<br/>視野外オブジェクト除外]
    C --> C3[LOD<br/>距離による詳細度調整]
```

### 7.2 状態管理最適化

```typescript
// 派生atomでメモ化
const ghostBlockAtom = atom((get) => {
  const block = get(currentBlockAtom);
  const field = get(fieldAtom);
  // 重い計算をメモ化
  return calculateGhostPosition(block, field);
});

// 必要なatomのみサブスクライブ
const Component = () => {
  const status = useAtomValue(statusAtom); // statusのみ購読
  // ...
};
```

### 7.3 メモリ管理

```mermaid
graph LR
    A[コンポーネント<br/>マウント] --> B[Three.jsオブジェクト<br/>生成]
    B --> C[レンダリング]
    C --> D[コンポーネント<br/>アンマウント]
    D --> E[dispose呼び出し<br/>メモリ解放]

    E --> F[Geometry.dispose]
    E --> G[Material.dispose]
    E --> H[Texture.dispose]
```

---

## 8. セキュリティアーキテクチャ

### 8.1 クライアントサイドセキュリティ

```mermaid
graph TD
    A[セキュリティ対策] --> B[XSS対策]
    A --> C[CSP設定]
    A --> D[入力検証]

    B --> B1[Reactの自動エスケープ]
    B --> B2[dangerouslySetInnerHTML禁止]

    C --> C1[script-src 'self']
    C --> C2[style-src 'self' 'unsafe-inline']

    D --> D1[キー入力のホワイトリスト]
    D --> D2[座標範囲チェック]
```

### 8.2 Content Security Policy設定例

```typescript
// next.config.js
const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: `
      default-src 'self';
      script-src 'self' 'unsafe-eval';
      style-src 'self' 'unsafe-inline';
      img-src 'self' data:;
      font-src 'self';
    `.replace(/\n/g, ''),
  },
];
```

---

## 9. デプロイアーキテクチャ

### 9.1 デプロイフロー

```mermaid
graph LR
    A[ローカル開発] --> B[Git Push]
    B --> C[GitHub]
    C --> D[Vercel/Netlify<br/>自動デプロイ]
    D --> E[本番環境]

    subgraph "CI/CD"
        C --> F[ESLint]
        C --> G[Type Check]
        C --> H[Build Test]
        F --> D
        G --> D
        H --> D
    end
```

### 9.2 環境構成

| 環境 | URL | 用途 |
|------|-----|------|
| Development | localhost:3000 | ローカル開発 |
| Staging | staging.example.com | テスト環境 |
| Production | tetris3d.example.com | 本番環境 |

---

## 10. スケーラビリティ設計

### 10.1 将来的な拡張ポイント

```mermaid
graph TD
    A[Phase 1<br/>基本機能] --> B[Phase 2<br/>機能拡張]
    B --> C[Phase 3<br/>マルチプレイ]

    A --> A1[ローカルのみ]
    B --> B1[バックエンドAPI連携]
    B --> B2[ローカルストレージ]
    C --> C1[WebSocket通信]
    C --> C2[リアルタイム対戦]
```

### 10.2 APIアーキテクチャ（将来実装）

```mermaid
graph TB
    subgraph "Frontend"
        A[Next.js App]
    end

    subgraph "Backend（将来）"
        B[Next.js API Routes]
        C[Database<br/>PostgreSQL]
        D[Redis Cache]
    end

    A -->|REST API| B
    B --> C
    B --> D

    B --> E[ユーザー管理]
    B --> F[スコア保存]
    B --> G[ランキング取得]
```

---

## 11. エラーハンドリングアーキテクチャ

### 11.1 エラー境界設計

```mermaid
graph TD
    A[Root Error Boundary] --> B[Game Error Boundary]
    B --> C[GameScene]
    B --> D[UI Components]

    E[Error発生] --> F{Error Type}
    F -->|Rendering Error| G[Fallback UI表示]
    F -->|Logic Error| H[エラーログ記録]
    F -->|Critical Error| I[ゲーム再起動提案]

    G --> J[エラーメッセージ<br/>再試行ボタン]
```

### 11.2 エラーハンドリング戦略

```typescript
// Error Boundary Component
class GameErrorBoundary extends React.Component {
  componentDidCatch(error: Error, info: ErrorInfo) {
    // ログ記録
    console.error('Game Error:', error, info);

    // ユーザーフィードバック
    this.setState({ hasError: true, error });
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback error={this.state.error} />;
    }
    return this.props.children;
  }
}
```

---

## 12. テストアーキテクチャ

### 12.1 テスト戦略

```mermaid
graph TD
    A[テスト戦略] --> B[ユニットテスト]
    A --> C[統合テスト]
    A --> D[E2Eテスト]

    B --> B1[ゲームロジック<br/>Jest]
    B --> B2[ユーティリティ関数<br/>Jest]

    C --> C1[コンポーネント<br/>React Testing Library]
    C --> C2[フック<br/>@testing-library/react-hooks]

    D --> D1[ゲームフロー<br/>Playwright/Cypress]
```

### 12.2 テストカバレッジ目標

| カテゴリ | 目標カバレッジ |
|---------|--------------|
| ゲームロジック | 90%+ |
| ユーティリティ | 85%+ |
| コンポーネント | 70%+ |
| 全体 | 80%+ |

---

## 13. モニタリング・ログ設計

### 13.1 ログレベル

```mermaid
graph LR
    A[ログレベル] --> B[ERROR<br/>エラー発生]
    A --> C[WARN<br/>警告]
    A --> D[INFO<br/>重要イベント]
    A --> E[DEBUG<br/>開発用詳細]

    style B fill:#ff0000,color:#ffffff
    style C fill:#ff9900,color:#000000
    style D fill:#0099ff,color:#ffffff
    style E fill:#cccccc,color:#000000
```

### 13.2 モニタリング項目（将来実装）

| 項目 | 測定内容 | ツール候補 |
|------|---------|-----------|
| FPS | フレームレート | カスタム実装 |
| メモリ使用量 | JSヒープサイズ | Performance API |
| エラー率 | エラー発生頻度 | Sentry |
| ユーザーセッション | プレイ時間、離脱率 | Google Analytics |

---

## 14. アーキテクチャ原則

### 14.1 設計原則

1. **単一責任の原則（SRP）**
   - 各コンポーネント・モジュールは1つの責任のみ持つ

2. **依存性逆転の原則（DIP）**
   - ビジネスロジックはUIレイヤーに依存しない
   - インターフェースを通じて疎結合を維持

3. **関心の分離（SoC）**
   - ゲームロジック / 描画 / 状態管理を分離

4. **イミュータビリティ**
   - 状態は常に不変更新（Jotaiのベストプラクティス）

### 14.2 コーディング規約

- **命名規則**:
  - コンポーネント: PascalCase
  - 関数・変数: camelCase
  - 定数: UPPER_SNAKE_CASE
  - ファイル名: コンポーネントはPascalCase、その他はcamelCase

- **ファイル構成**:
  - 1ファイル1エクスポート（コンポーネント・主要関数）
  - 関連するユーティリティは同一ディレクトリに配置

---

## 15. アーキテクチャ決定記録（ADR）

### ADR-001: 状態管理にJotaiを選択

**コンテキスト**: グローバル状態管理ライブラリの選定

**決定**: Jotaiを採用

**理由**:
- 小〜中規模アプリケーションに最適
- 原子的な状態管理でパフォーマンス良好
- TypeScriptとの相性が良い
- Boilerplateが少ない

**代替案**: Redux Toolkit, Zustand

---

### ADR-002: React Three Fiberを使用

**コンテキスト**: Three.jsの統合方法

**決定**: React Three Fiber（R3F）を採用

**理由**:
- Reactのコンポーネントツリーで3Dシーンを宣言的に記述
- React hooksとの自然な統合
- 自動メモリ管理
- 豊富なエコシステム（drei等）

**代替案**: 素のThree.js直接使用

---

### ADR-003: Next.js App Routerを採用

**コンテキスト**: Next.jsのルーティングシステム選択

**決定**: App Router（Next.js 13+）を採用

**理由**:
- 将来的な標準
- Server Componentsの活用（将来的に）
- レイアウトの柔軟性

**代替案**: Pages Router

---

## 16. 参照ドキュメント

- [要件定義書](./01_requirements_definition.md)
- [技術仕様書](./02_technical_specification.md)
- [ゲームデザイン仕様書](./03_game_design.md)
- [Next.js Documentation](https://nextjs.org/docs)
- [React Three Fiber Documentation](https://docs.pmnd.rs/react-three-fiber/)
- [Jotai Documentation](https://jotai.org/)

---

**文書ステータス**: レビュー中
**最終更新**: 2025-11-14
