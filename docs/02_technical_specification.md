# システム開発 詳細設計書

## 1. 基本情報

- **システム名**: 3D Tetris Game
- **サブシステム / モジュール名**: ゲームコア機能
- **作成日**: 2025-11-14
- **作成者**: Development Team
- **版数**: v1.0.0

---

## 2. 対象範囲

### 2.1 対象業務 / 機能
- 3Dテトリスゲームのコア機能実装
- ゲームロジック（ブロック操作、衝突判定、ライン消去）
- 3Dレンダリング（Three.js）
- ユーザー入力処理
- ゲーム状態管理

### 2.2 関連システム
- Next.js (App Router) - フロントエンドフレームワーク
- Three.js / React Three Fiber - 3Dレンダリング
- Jotai - 状態管理ライブラリ

### 2.3 前提条件
- Node.js 18.x 以上
- npm または yarn パッケージマネージャ
- WebGL 2.0対応ブラウザ
- TypeScript 5.x

### 2.4 非対象範囲（初期バージョン）
- バックエンドAPI連携
- ユーザー認証
- オンラインマルチプレイ
- スコアランキング（サーバー側）
- モバイルデバイス対応

---

## 3. 機能仕様

### 3.1 概要

#### 3.1.1 機能の目的
3次元空間でのテトリスゲームを提供し、従来の2Dテトリスとは異なる立体的なパズル体験を実現する。

#### 3.1.2 利用者 / アクター
- **プレイヤー**: ゲームをプレイする一般ユーザー

### 3.2 入出力定義

#### 3.2.1 入力データ
| 入力種別 | 入力方法 | データ内容 |
|---------|---------|-----------|
| キーボード入力 | キーボード | ブロック移動・回転操作 |
| マウス入力 | マウスドラッグ/ホイール | カメラ視点制御 |
| ゲーム設定 | 定数ファイル | フィールドサイズ、落下速度等 |

#### 3.2.2 出力データ
| 出力種別 | 出力形式 | データ内容 |
|---------|---------|-----------|
| 3Dレンダリング | Canvas (WebGL) | ゲームフィールド、ブロック表示 |
| UI表示 | HTML/CSS | スコア、Next表示、操作説明 |
| ゲーム状態 | Jotai Atom | 内部状態管理 |

### 3.3 画面仕様

#### 3.3.1 メインゲーム画面

```mermaid
graph TB
    subgraph "メインゲーム画面レイアウト"
        A[ヘッダー: タイトル]
        B[左サイドバー: 統計情報]
        C[中央: 3Dゲームビュー]
        D[右サイドバー: Next表示]
        E[フッター: 操作説明]
    end
```

#### 3.3.2 UI構成要素

**ヘッダー**
- ゲームタイトル
- 一時停止ボタン
- 新規ゲームボタン

**左サイドバー**
- 消去ライン数表示
- 経過時間表示
- (スコア表示枠 - 将来実装用)

**中央エリア**
- Three.jsレンダリングCanvas
- 3Dゲームフィールド (10x10x20)
- カメラ視点操作可能

**右サイドバー**
- Next 3個のブロックプレビュー
- 各ブロックの3D小型表示

**フッター**
- キーボード操作ガイド
- カメラ操作説明

#### 3.3.3 入力チェック仕様
- キー入力のデバウンス処理（連続入力制御）
- 無効な操作の無視（壁貫通、回転不可等）
- ゲーム状態による入力制限（一時停止中、ゲームオーバー時）

---

## 4. データ構造

### 4.1 主要データ型定義

#### 4.1.1 座標型
```typescript
type Position3D = {
  x: number;  // X座標 (0-9)
  y: number;  // Y座標 (0-9)
  z: number;  // Z座標 (0-19)
};
```

#### 4.1.2 ブロック型
```typescript
type BlockType = 'I' | 'L' | 'T' | 'O' | 'Z';

type Block = {
  type: BlockType;
  position: Position3D;  // ブロックの基準位置
  rotation: {
    x: number;  // X軸周り回転角度 (0, 90, 180, 270)
    y: number;  // Y軸周り回転角度
    z: number;  // Z軸周り回転角度
  };
  cells: Position3D[];  // ブロックを構成する各セルの相対座標
};
```

#### 4.1.3 ゲームフィールド型
```typescript
type GameField = boolean[][][];  // [x][y][z] - true: セル埋まっている, false: 空
// サイズ: [10][10][20]
```

#### 4.1.4 ゲーム状態型
```typescript
type GameStatus = 'idle' | 'playing' | 'paused' | 'gameover';

type GameState = {
  status: GameStatus;
  field: GameField;
  currentBlock: Block | null;
  nextBlocks: BlockType[];  // 次の3個
  statistics: {
    linesCleared: number;
    elapsedTime: number;  // 秒単位
  };
};
```

### 4.2 Jotai Atom構成

```mermaid
graph TD
    A[gameStateAtom] --> B[statusAtom]
    A --> C[fieldAtom]
    A --> D[currentBlockAtom]
    A --> E[nextBlocksAtom]
    A --> F[statisticsAtom]

    B --> B1[idle/playing/paused/gameover]
    C --> C1[GameField配列]
    D --> D1[現在操作中のBlock]
    E --> E1[次の3個のBlockType配列]
    F --> F1[linesCleared, elapsedTime]
```

### 4.3 ブロック形状定義

各ブロックタイプの基本形状を相対座標で定義：

```typescript
const BLOCK_SHAPES: Record<BlockType, Position3D[]> = {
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

---

## 5. 処理フロー

### 5.1 ゲーム開始処理

```mermaid
flowchart TD
    A[ゲーム開始] --> B[フィールド初期化<br/>10x10x20 全てfalse]
    B --> C[Next用ブロック3個生成]
    C --> D[最初のブロック生成]
    D --> E[ゲームステータス=playing]
    E --> F[ゲームループ開始]
    F --> G[タイマー開始]
```

### 5.2 ゲームループ処理

```mermaid
flowchart TD
    A[ゲームループ<br/>requestAnimationFrame] --> B{status = playing?}
    B -->|No| A
    B -->|Yes| C[経過時間更新]
    C --> D{落下タイミング?<br/>1秒ごと}
    D -->|No| E[入力処理]
    D -->|Yes| F[ブロック1マス落下]
    F --> G{衝突判定}
    G -->|衝突なし| E
    G -->|衝突あり| H[ブロック固定]
    H --> I[ライン消去チェック]
    I --> J[Next表示更新]
    J --> K[新ブロック生成]
    K --> L{生成位置に衝突?}
    L -->|Yes| M[ゲームオーバー]
    L -->|No| E
    E --> N[レンダリング]
    N --> A
```

### 5.3 ブロック移動・回転処理

```mermaid
flowchart TD
    A[キー入力受信] --> B{入力種別判定}
    B -->|移動キー| C[移動先座標計算]
    B -->|回転キー| D[回転後座標計算]
    B -->|その他| E[終了]

    C --> F{衝突判定}
    D --> F

    F -->|衝突なし| G[ブロック位置/回転更新]
    F -->|衝突あり| H[操作無効化]

    G --> I[状態更新]
    H --> E
    I --> E
```

### 5.4 ライン消去処理

```mermaid
flowchart TD
    A[ライン消去チェック開始] --> B[Z=0から19まで走査]
    B --> C{Z層が完全に埋まっている?<br/>100セル全てtrue}
    C -->|No| D{次のZ層あり?}
    C -->|Yes| E[該当Z層のセルをfalseに]
    E --> F[Z+1以上の層を1段下に移動]
    F --> G[消去ライン数+1]
    G --> H[消去アニメーション実行]
    H --> D
    D -->|Yes| B
    D -->|No| I[処理完了]
```

### 5.5 衝突判定処理

```mermaid
flowchart TD
    A[衝突判定開始] --> B[ブロックの全セル座標取得]
    B --> C{各セルに対して}
    C --> D{X座標が0-9の範囲内?}
    D -->|No| E[衝突あり]
    D -->|Yes| F{Y座標が0-9の範囲内?}
    F -->|No| E
    F -->|Yes| G{Z座標が0-19の範囲内?}
    G -->|No| E
    G -->|Yes| H{field配列の該当位置がtrue?}
    H -->|Yes| E
    H -->|No| I{全セル確認完了?}
    I -->|No| C
    I -->|Yes| J[衝突なし]
```

---

## 6. インターフェース仕様

### 6.1 コンポーネント間インターフェース

#### 6.1.1 ゲームロジック関数

```typescript
// ブロック生成
function generateBlock(type: BlockType): Block;

// ブロック移動
function moveBlock(
  block: Block,
  direction: 'x+' | 'x-' | 'y+' | 'y-' | 'z-'
): Block;

// ブロック回転
function rotateBlock(
  block: Block,
  axis: 'x' | 'y' | 'z',
  clockwise: boolean
): Block;

// 衝突判定
function checkCollision(
  block: Block,
  field: GameField
): boolean;

// ライン消去判定
function checkAndClearLines(
  field: GameField
): { field: GameField; linesCleared: number };

// ゲームオーバー判定
function checkGameOver(
  block: Block,
  field: GameField
): boolean;
```

#### 6.1.2 カスタムフック

```typescript
// ゲームループ
function useGameLoop(onTick: () => void, interval: number): void;

// キーボード入力
function useKeyboard(): {
  pressedKeys: Set<string>;
  isKeyPressed: (key: string) => boolean;
};

// カメラ制御
function useCameraControls(canvasRef: RefObject<HTMLCanvasElement>): void;
```

---

## 7. 非機能要件対応

### 7.1 セキュリティ
- **XSS対策**: React/Next.jsのデフォルトエスケープ機能を使用
- **CSP設定**: Next.js設定でContent Security Policy適用
- **入力検証**: すべてのユーザー入力を検証

### 7.2 性能 / スループット

#### 7.2.1 レンダリング最適化
- Three.jsのインスタンシング機能でブロック描画を最適化
- `useMemo`, `useCallback`でReactコンポーネントの再レンダリング最小化
- ゲームループを`requestAnimationFrame`で実装し60 FPSを維持

#### 7.2.2 計算処理最適化
- 衝突判定を必要最小限のセルのみチェック
- ライン消去チェックはブロック設置時のみ実行
- 状態更新はバッチ処理で実施

### 7.3 障害対応

#### 7.3.1 エラーハンドリング
```typescript
try {
  // Three.js初期化
  renderer.render(scene, camera);
} catch (error) {
  console.error('Rendering error:', error);
  // フォールバック: 2Dモード表示またはエラーメッセージ
  displayErrorMessage('WebGL not supported');
}
```

#### 7.3.2 デグレード戦略
- WebGL 2.0非対応時: 警告メッセージ表示
- 低性能デバイス: グラフィック品質自動調整（アンチエイリアス無効化等）

### 7.4 ログ出力仕様

```typescript
// 開発環境: 詳細ログ
console.debug('Block moved:', { block, newPosition });

// 本番環境: エラーログのみ
console.error('Critical error:', error);

// ゲームイベントログ
logger.info('Line cleared', { linesCleared: 2, totalLines: 10 });
```

---

## 8. テスト観点

### 8.1 単体テスト観点

#### 8.1.1 ゲームロジック
- [ ] ブロック生成: 各タイプの形状が正しく生成される
- [ ] 移動処理: 各方向への移動が正しく動作
- [ ] 回転処理: 3軸すべての回転が正しく計算される
- [ ] 衝突判定: 壁、床、既存ブロックとの衝突を正しく検出
- [ ] ライン消去: 完全に埋まった層のみ消去される
- [ ] ブロック落下: 上層ブロックが正しく下に移動

#### 8.1.2 ユーティリティ関数
- [ ] 座標変換: 回転行列の計算が正しい
- [ ] 範囲チェック: フィールド境界判定が正確
- [ ] Next生成: ランダムなブロックタイプが生成される

### 8.2 結合テスト観点

#### 8.2.1 ゲームフロー
- [ ] ゲーム開始から終了まで一連の流れが正常動作
- [ ] ブロック操作→設置→消去→新ブロック生成のサイクル
- [ ] 一時停止/再開が正しく機能
- [ ] ゲームオーバー判定と画面遷移

#### 8.2.2 UI/UX
- [ ] キーボード入力が正しくゲームロジックに反映
- [ ] カメラ操作がスムーズに動作
- [ ] Next表示が正しく更新される
- [ ] 統計情報（ライン数、時間）が正確

#### 8.2.3 パフォーマンス
- [ ] 60 FPS維持（Chrome DevTools Performance測定）
- [ ] メモリリークがない（長時間プレイテスト）
- [ ] ブラウザ互換性（Chrome, Firefox, Safari, Edge）

---

## 9. 補足 / 備考

### 9.1 参照文書
- [要件定義書](./01_requirements_definition.md)
- [Next.js Documentation](https://nextjs.org/docs)
- [Three.js Documentation](https://threejs.org/docs/)
- [React Three Fiber Documentation](https://docs.pmnd.rs/react-three-fiber/)
- [Jotai Documentation](https://jotai.org/)

### 9.2 注意事項

#### 9.2.1 3D回転の実装
- 回転行列の計算はThree.jsの`Quaternion`または`Euler`を利用
- ブロックの各セル座標を基準点周りで回転
- 90度単位での回転のみ許可（自由回転は不可）

#### 9.2.2 状態管理の注意
- Jotai atomの更新は不変性を保つ（イミュータブル）
- 配列のコピーは`structuredClone`または spread演算子を使用
- パフォーマンス重視の箇所は派生atomを活用

#### 9.2.3 Three.jsメモリ管理
- コンポーネントアンマウント時に`dispose()`で3Dオブジェクト解放
- テクスチャ、ジオメトリ、マテリアルの適切な破棄
- React Three Fiberの自動クリーンアップ機能を活用

---

**文書ステータス**: レビュー中
**次のアクション**: 実装フェーズへの移行準備
