import type { SiteCopy } from './types'

const copy: SiteCopy = {
    nav: {
        documentation: 'ドキュメント',
        exploreIcons: 'アイコンを探索',
        blog: 'ブログ',
    },
    header: {
        navigationMenu: 'ナビゲーションメニュー',
        primaryNavigation: 'メインナビゲーション',
        home: 'Solar Iconsのホーム',
        openNavigation: 'ナビゲーションを開く',
        closeNavigation: 'ナビゲーションを閉じる',
        toggleTheme: 'テーマを切り替え',
        search: '検索',
    },
    languageMenu: {
        label: '言語を変更',
    },
    version: {
        body: 'v1のドキュメントを表示しています。Solar Icons v2は安定版となり、CSS変数、組み込みのDuotone、フレームワークごとのパッケージをもたらします。',
        cta: 'v2を見る',
    },
    github: {
        label: stars => `GitHubのSolar Icons、スター${stars}件`,
    },
    notFound: {
        body: 'このページは存在しません。',
        back: 'ホームに戻る',
    },
    share: {
        share: '共有',
        copied: 'リンクをコピーしました',
    },
    rate: {
        question: 'このガイドは役に立ちましたか？',
        good: 'はい',
        bad: 'いいえ',
        thanks: 'フィードバックありがとうございます！',
        viewOnGitHub: 'GitHubで見る',
        again: '再度送信',
        placeholder: 'フィードバックを入力…',
        submit: '送信',
    },
    footer: {
        bottomText: year =>
            `© ${year} Solar Icons. コードはMITライセンス。アイコンは480 Design（CC BY 4.0）。`,
        labels: {
            Documentation: 'ドキュメント',
            Community: 'コミュニティ',
            Resources: 'リソース',
            'Other projects': 'その他のプロジェクト',
            'Request an icon': 'アイコンをリクエスト',
            Contribute: 'コントリビュート',
            Issues: 'Issue',
            'Figma library': 'Figmaライブラリ',
            'Figma plugin': 'Figmaプラグイン',
            License: 'ライセンス',
            Changelog: 'リリースノート',
        },
    },
    blog: {
        title: 'ブログ',
        description: 'Solar Icons、インターフェースデザイン、開発に関する記事。',
        filterArticles: '記事を絞り込み',
        all: 'すべて',
        noArticles: '記事が見つかりません。',
        viewAll: 'すべての記事を見る',
        backToBlog: 'ブログに戻る',
        moreArticles: 'さらに記事',
        readDocs: 'ドキュメントを読む',
        keepReading: '続きを読む',
        readArticle: '記事を読む',
        draft: '開発中に表示される下書き。',
        draftBadge: '下書き',
        latestArticles: '最新の記事',
        tags: {
            'Icon systems': 'アイコンシステム',
            'Design systems': 'デザインシステム',
            Licensing: 'ライセンス',
        },
    },
}

export default copy
