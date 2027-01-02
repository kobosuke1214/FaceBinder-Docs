import { defineConfig } from 'vitepress'

export default defineConfig({
  // GitHub Actions からは VITEPRESS_BASE が自動で渡されます（リポジトリ名に応じて /<repo>/ または /）。
  // ローカル表示時は '/' が使われます。
  base: process.env.VITEPRESS_BASE || '/',

  title: 'FaceBinder',
  description: 'VRChat向けアバターの表情アニメーションをサムネイル一覧で管理・編集・割り当てできるUnityエディタ拡張',
  cleanUrls: true,
  lastUpdated: true,

  // 後から英語（en）・韓国語（ko）を追加する際は、docs/en/ と docs/ko/ を作成し、
  // 下の locales ブロックに en / ko の定義を追記してください。
  locales: {
    root: {
      label: '日本語',
      lang: 'ja',
      themeConfig: {
        nav: [
          { text: 'はじめに', link: '/guide/getting-started' },
          { text: '機能ガイド', link: '/guide/clip-gallery' },
          { text: 'FAQ・困ったとき', link: '/guide/troubleshooting' },
          { text: '更新履歴', link: '/guide/changelog' }
        ],
        sidebar: [
          {
            text: '基本',
            items: [
              { text: '導入とはじめての3ステップ', link: '/guide/getting-started' },
              { text: 'Clip Gallery（一覧・プレビュー）', link: '/guide/clip-gallery' },
              { text: 'BlendShapes とクリップ編集', link: '/guide/blendshapes' }
            ]
          },
          {
            text: 'アバターへの割り当て',
            items: [
              { text: 'ハンドサイン', link: '/guide/hand-signs' },
              { text: '表情メニューとフォルダビュー', link: '/guide/expression-menus' },
              { text: '基本顔・まばたき・口パク', link: '/guide/base-blink-lipsync' }
            ]
          },
          {
            text: '応用・仕様・診断',
            items: [
              { text: '応用機能', link: '/guide/advanced' },
              { text: '表情とモーションを分けて管理する', link: '/guide/split-motion' },
              { text: 'フェイストラッキングとの両立', link: '/guide/face-tracking' },
              { text: '設定・出力フォルダ・技術仕様', link: '/guide/settings' },
              { text: 'パラメータ仕様', link: '/guide/parameters' },
              { text: 'アバター診断・FAQ', link: '/guide/troubleshooting' },
              { text: '更新履歴', link: '/guide/changelog' }
            ]
          }
        ],
        outline: {
          label: '目次',
          level: [2, 3]
        },
        docFooter: {
          prev: '前のページ',
          next: '次のページ'
        },
        lastUpdated: {
          text: '最終更新'
        },
        returnToTopLabel: 'ページ上部へ',
        sidebarMenuLabel: 'メニュー',
        darkModeSwitchLabel: '外観'
      }
    }
  },

  themeConfig: {
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: {
                buttonText: '検索',
                buttonAriaLabel: 'マニュアルを検索'
              },
              modal: {
                noResultsText: '該当する項目が見つかりませんでした',
                resetButtonTitle: '検索条件をクリア',
                footer: {
                  selectText: '選択',
                  navigateText: '移動',
                  closeText: '閉じる'
                }
              }
            }
          }
        }
      }
    }
  }
})
