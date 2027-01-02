---
layout: home

hero:
  name: FaceBinder
  text: VRChat向け表情管理・編集・割り当てエディタ
  tagline: 既存FXのクリップ差し替えから、アバター組み込みをベースにした新規構築・まばたきやリップシンクの破綻防止・ギミック共存まで、自分の改変スタイルに合わせて使えるUnityエディタ拡張です。
  actions:
    - theme: brand
      text: はじめての3ステップ
      link: /guide/getting-started
    - theme: alt
      text: 機能ガイドを見る
      link: /guide/clip-gallery

features:
  - title: 既存を壊さない設計とギミック共存
    details: 既存Controllerのクリップ差し替えやレイヤー単位の非破壊差し替えから、組み込み設定を取り込んだ新規作成まで対応。ギミックが多いアバターでも譲り合いながら共存できます。
  - title: 破綻防止・Contact・競合防止を標準内蔵
    details: ランダムまばたき・まばたき深度・発話時の口リセット・Contact表情・他ギミックとの競合防止を1つに統合。特定アバターに依存しない汎用設計です。
  - title: 高機能な BlendShapes 編集と基本顔反映
    details: 自動グループ化と条件調整できる子グループ化、お気に入り、2F対応の絞り込み、クリップから基本顔への反映、Inspector置き換えを備えています。
  - title: 耳や小物の「モーション」を分離管理
    details: 表情と耳・尻尾・小物のモーションを別枠で合成。市販の耳Animationの活用や、表情セットAnimationからモーションだけを取り出して使い回せます。
---

## FaceBinder でできること

FaceBinder は、アバターに最初から入っている表情や自分で組んだ Animator を活かしながら、表情クリップの確認・編集・割り当てをまとめて行える Unity エディタ拡張です。

- **サムネイル一覧と BlendShapes 編集** — 顔の正面を自動計算してサムネイルを作成し、画面上部の帯の色で誤操作を防ぎながら編集できます。自動グループ化・お気に入り・2フレーム対応の状態フィルタ・基本顔への一括反映を備えています（[Clip Gallery](/guide/clip-gallery) / [BlendShapes](/guide/blendshapes)）。
- **既存を活かす割り当てとギミック共存** — 既存 FX のクリップ差し替え、FX コピーやレイヤー単位の非破壊差し替え（Layer Placement）、組み込み設定を取り込んでの新規作成・再生成に対応します。他ギミック動作時の自動譲り合いや Write Defaults ON/OFF の自動判定も備えています（[ハンドサイン](/guide/hand-signs) / [表情メニュー](/guide/expression-menus)）。
- **まばたき・口パクの破綻防止と Contact・AFK・FT 両立** — ランダムまばたき（2回連続・深度調整・視線を止めないまばたきOFF）、発話中に表情の口を戻す「口リセット」、Contact 表情、AFK 表情、同期ビット消費 0 のフェイストラッキング両立を内蔵しています（[基本顔・まばたき・口パク](/guide/base-blink-lipsync) / [応用機能](/guide/advanced) / [FT 両立](/guide/face-tracking)）。
- **耳や小物のモーション分離とメニュー整理** — 既存のハンドサインや表情メニューに非破壊で「追加モーション枠」を付けられ、混在クリップから BlendShape を自動除外して再生できます。アバター全体の ExMenu をフォルダ感覚で整理できる Menu Placement と設定 JSON 引き継ぎも備えています（[モーション分離](/guide/split-motion) / [設定・技術仕様](/guide/settings)）。

---

## 動作環境

| 項目 | 要件・確認済み環境 |
| :--- | :--- |
| **Unity** | Unity 2022.3（確認済み: `2022.3.22f1`） |
| **VRChat SDK** | VRChat SDK - Avatars `3.10.6` 以上 |
| **Modular Avatar（MA）** | `1.19.3` 以上。アバターへ組み込む機能に必要です（表情クリップの一覧と編集は無くても使えます）。 |
| **NDMF** | `1.15.1` 以上。Modular Avatar と同じく、アバターへ組み込む機能に必要です。 |
| **表示言語** | 日本語 / English / 한국어（ウィンドウ内で切り替え可能） |

---

## 更新履歴・サポート

- 各バージョンの変更点は [更新履歴](/guide/changelog) をご覧ください。
- 利用規約・ライセンスの詳細は、BOOTH 商品ページおよび同梱の「利用規約.txt」をご確認ください。
- 不具合報告や使い方の質問は、[アバター診断・FAQ](/guide/troubleshooting) を確認のうえ、BOOTH メッセージまたは公式 X までご連絡ください。
