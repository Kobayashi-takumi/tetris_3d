# タスク一覧 - 3D Tetris 実装タスク

このディレクトリには、3D Tetrisゲームの実装を段階的に進めるための詳細なタスクチェックリストが含まれています。

---

## タスクフェーズ概要

```mermaid
graph LR
    A[Phase 0<br/>初期化<br/>1-2h] --> B[Phase 1<br/>基盤構築<br/>3-4h]
    B --> C[Phase 2<br/>コアロジック<br/>6-8h]
    C --> D[Phase 3<br/>3D描画<br/>6-8h]
    D --> E[Phase 4<br/>UI統合<br/>6-8h]
    E --> F[Phase 5<br/>仕上げ<br/>4-6h]

    style A fill:#95a5a6,color:#ffffff
    style B fill:#3498db,color:#ffffff
    style C fill:#9b59b6,color:#ffffff
    style D fill:#e74c3c,color:#ffffff
    style E fill:#f39c12,color:#ffffff
    style F fill:#2ecc71,color:#ffffff
```

**総想定時間**: 26-36時間

---

## フェーズ別タスクファイル

| Phase | ファイル | 内容 | 想定時間 | ステータス |
|-------|---------|------|----------|-----------|
| **Phase 0** | [phase0_initialization.md](./phase0_initialization.md) | プロジェクト初期化 | 1-2時間 | ⬜ 未着手 |
| **Phase 1** | [phase1_foundation.md](./phase1_foundation.md) | 基盤構築（型定義・状態管理） | 3-4時間 | ⬜ 未着手 |
| **Phase 2** | [phase2_core_logic.md](./phase2_core_logic.md) | コアゲームロジック実装 | 6-8時間 | ⬜ 未着手 |
| **Phase 3** | [phase3_3d_rendering.md](./phase3_3d_rendering.md) | 3D描画実装（Three.js） | 6-8時間 | ⬜ 未着手 |
| **Phase 4** | [phase4_ui_integration.md](./phase4_ui_integration.md) | UI統合・ゲームループ | 6-8時間 | ⬜ 未着手 |
| **Phase 5** | [phase5_polish.md](./phase5_polish.md) | 仕上げ・最適化・テスト | 4-6時間 | ⬜ 未着手 |

---

## 各Phaseの概要

### Phase 0: プロジェクト初期化（1-2時間）

**目標**: Next.jsプロジェクトのセットアップと開発環境の構築

**主要タスク**:
- Next.jsプロジェクト作成
- 依存パッケージインストール（Three.js, Jotai等）
- ディレクトリ構造セットアップ
- 設定ファイル作成（TypeScript, ESLint, Prettier）
- 基本型定義作成
- 開発サーバー起動確認

**完了条件**:
- `npm run dev`でサーバーが起動する
- TypeScriptエラーがない
- ディレクトリ構造が整っている

---

### Phase 1: 基盤構築（3-4時間）

**目標**: TypeScript型システム、Jotai状態管理、基本Hooksの実装

**主要タスク**:
- TypeScript型定義完成（game.ts, block.ts, field.ts）
- 定数定義（フィールドサイズ、色、キーバインド等）
- ブロック形状定義（5種類）
- Jotai Atoms作成（5つのatom）
- バリデーション関数作成
- useKeyboardフック作成
- テストページ作成

**完了条件**:
- すべての型定義が完成
- Jotai atomが動作する
- キーボード入力が検出できる

---

### Phase 2: コアゲームロジック実装（6-8時間）

**目標**: ゲームの中核となるロジックの実装とテスト

**主要タスク**:
- ブロック生成ロジック（blockGenerator.ts）
- 回転計算ユーティリティ（rotation.ts）
- 衝突判定ロジック（collision.ts）
- ブロック移動・回転ロジック（blockMovement.ts）
- ライン消去ロジック（lineClear.ts）
- ゲームオーバー判定（gameOver.ts）
- ユニットテスト作成（カバレッジ90%+目標）

**完了条件**:
- すべてのゲームロジック関数が動作
- ユニットテストが通過（カバレッジ90%+）
- テストページで動作確認

---

### Phase 3: 3D描画実装（6-8時間）

**目標**: Three.js/React Three Fiberによる3D描画システムの構築

**主要タスク**:
- Three.js基本設定（materials, geometries, lights）
- GameFieldコンポーネント（グリッド・境界線）
- Blockコンポーネント（3D表示）
- GhostBlockコンポーネント（半透明表示）
- Cameraコンポーネント
- カメラ制御フック（useCameraControls）
- GameSceneコンポーネント（全体統合）
- パフォーマンス最適化

**完了条件**:
- 3Dフィールドが表示される
- ブロックが3D表示される
- ゴーストブロックが表示される
- カメラ操作が動作する
- 60 FPS維持

---

### Phase 4: UI統合・ゲームループ（6-8時間）

**目標**: UIコンポーネント、ゲームループ、キーボード操作の統合

**主要タスク**:
- UIコンポーネント作成（Header, Statistics, NextBlocks, Controls, PauseScreen, GameOverScreen）
- ゲームループ実装（useGameLoop）
- ゲームロジック統合（useGameLogic）
- ゲーム初期化ロジック（gameInit.ts）
- GameContainerコンポーネント
- メインページ統合
- 一時停止・再開機能
- New Game機能
- 高速落下機能

**完了条件**:
- ゲームが最初から最後までプレイできる
- すべてのUIが動作する
- キーボード操作がすべて動作する

---

### Phase 5: 仕上げ・最適化・テスト（4-6時間）

**目標**: バグ修正、パフォーマンス最適化、UI/UX改善、テスト実施

**主要タスク**:
- バグ修正（回転、ライン消去、ゲームオーバー判定等）
- パフォーマンス最適化（60 FPS維持、メモリリーク対策）
- UI/UX改善（アニメーション、レスポンシブデザイン）
- 統合テスト実施
- ブラウザ互換性確認（Chrome, Firefox, Safari, Edge）
- コード品質向上（ESLint, Prettier, TypeScript）
- ドキュメント最終化（README.md）
- ビルド確認
- デプロイ準備（オプション）

**完了条件**:
- すべてのバグが修正されている
- パフォーマンスが良好
- すべてのブラウザで動作
- プロダクション品質

---

## 使い方

### 1. 順番に進める

各Phaseを順番に進めてください。前のPhaseが完了していないと、次のPhaseに進めません。

### 2. チェックリストを活用

各タスクファイルには詳細なチェックリストがあります。1つずつチェックを入れながら進めてください。

### 3. 検証を必ず実施

各セクションの最後に「検証」があります。必ず実行して動作確認してください。

### 4. 完了条件を確認

各Phaseの最後に完了チェックリストがあります。すべてチェックできたら次のPhaseへ。

---

## 進捗管理

### 現在のステータス

- [ ] Phase 0: プロジェクト初期化
- [ ] Phase 1: 基盤構築
- [ ] Phase 2: コアゲームロジック実装
- [ ] Phase 3: 3D描画実装
- [ ] Phase 4: UI統合・ゲームループ
- [ ] Phase 5: 仕上げ・最適化・テスト

### 完了日記録

| Phase | 開始日 | 完了日 | 実際の所要時間 | メモ |
|-------|--------|--------|---------------|------|
| Phase 0 | _____ | _____ | _____ | _____ |
| Phase 1 | _____ | _____ | _____ | _____ |
| Phase 2 | _____ | _____ | _____ | _____ |
| Phase 3 | _____ | _____ | _____ | _____ |
| Phase 4 | _____ | _____ | _____ | _____ |
| Phase 5 | _____ | _____ | _____ | _____ |

---

## トラブルシューティング

### Phase 0で詰まった場合
- Next.jsのバージョンを確認
- Node.jsのバージョンを確認（18.x以上）
- 依存関係のインストールを再実行

### Phase 2でテストが通らない場合
- 型定義が正しいか確認
- import文が正しいか確認
- テストファイルのパスが正しいか確認

### Phase 3で3Dが表示されない場合
- ブラウザコンソールでエラー確認
- WebGL対応ブラウザか確認
- Canvasのサイズが正しいか確認

### Phase 4でキー入力が効かない場合
- useKeyboardフックが正しく動作しているか確認
- イベントリスナーが登録されているか確認
- ゲームステータスがplayingか確認

---

## 参照ドキュメント

- [実装計画書](../05_implementation_plan.md)
- [要件定義書](../01_requirements_definition.md)
- [技術仕様書](../02_technical_specification.md)
- [ゲームデザイン仕様書](../03_game_design.md)
- [アーキテクチャ設計書](../04_architecture.md)

---

## 次のステップ

まずは **Phase 0: プロジェクト初期化** から始めましょう！

👉 [phase0_initialization.md](./phase0_initialization.md)

---

**最終更新**: 2025-11-14
