import { catalogStats } from '~generated/utils'

import type { HomeCopy } from './types'

const copy: HomeCopy = {
    hero: {
        title: {
            part1: 'Solar Icons を、',
            part2: 'モダンフレームワークへ',
        },
        content: `${catalogStats.formattedIconCount} 個のユニークなアイコンを6スタイルで、モダンなWeb／モバイルフレームワーク向けにパッケージ化。`,
        exploreIcons: 'アイコンを探索',
        getStarted: 'はじめる',
    },
    features: {
        heading: {
            lead: 'すべての人のために',
            accent: '作られました',
        },
        intro: '6つのビジュアルスタイルを備えた完全なアイコンセット、フレームワークごとのネイティブパッケージ、型付きの自動補完、そしてAI対応ドキュメント。',
        cards: {
            explorer: {
                title: '探索と検索',
                description:
                    '1,200以上のアイコンをカテゴリで絞り込み、キーワードで検索し、サイズやウェイトを調整して、React、Svelte、Vueなどのコードスニペットをコピーできます。',
                action: '検索',
            },
            packages: {
                title: 'フレームワーク別パッケージ',
                description:
                    'フレームワークごとに1つのパッケージ。ネイティブに構築され、余分なレイヤーはありません。',
                action: 'パッケージ',
            },
            styles: {
                title: '6つのビジュアルスタイル',
                description:
                    '細いラインからソリッドな形状まで、すべてのアイコンを6スタイルで提供します。',
            },
            aiDocs: {
                title: 'AI対応ドキュメント',
                description:
                    'AIエージェント向けのコンテキストファイルllms.txtとllms-full.txtを含みます。任意のページをMarkdownとしてコピーし、Claude、ChatGPT、Cursorに読み込めます。',
                action: 'Docs',
            },
            dx: {
                title: '型付き自動補完',
                description:
                    'VS CodeやCursorでアイコンのウェイトを自動補完。インラインのJSDocとシンタックスハイライト付きのコードプレビューを備えています。',
            },
            figmaLibrary: {
                title: 'Figmaライブラリ',
                description:
                    'すべてのアイコンを6スタイルすべての編集可能なコンポーネントとして提供します。',
                action: 'ライブラリを開く',
            },
            figmaPlugin: {
                title: 'Figmaプラグイン',
                description: 'カタログを検索し、Figmaを離れずにアイコンを挿入できます。',
                action: 'プラグインを取得',
            },
            framerPlugin: {
                title: 'Framerプラグイン',
                description: 'カタログを検索し、Framerを離れずにアイコンを挿入できます。',
                action: 'プラグインを取得',
            },
            webflowPlugin: {
                title: 'Webflowアプリ',
                comingSoon: '近日公開',
                unavailable: 'まだ利用できません',
            },
        },
        explorerPreview: {
            lightAlt: 'ライトモードのSolar Iconsエクスプローラー',
            darkAlt: 'ダークモードのSolar Iconsエクスプローラー',
        },
        stylesCarousel: 'すべてのアイコンを6スタイルで順に表示します。矢印キーで切り替えられます。',
        figmaLibraryPreview: 'SolarアイコンでいっぱいのFigmaファイル',
        figmaLibraryFile: '/ ライブラリ',
        pluginPreview: 'Solar Iconsプラグイン：単語を入力するとアイコンが表示されます',
        pluginSearch: 'アイコンを検索',
        docsPreview: {
            copyMarkdown: 'Markdownをコピー',
            open: '開く',
            openInGithub: 'GitHubで開く',
            viewAsMarkdown: 'Markdownとして表示',
            openInScira: 'Scira AIで開く',
            openInChatgpt: 'ChatGPTで開く',
            openInClaude: 'Claudeで開く',
            openInCursor: 'Cursorで開く',
        },
    },
    packages: {
        heading: {
            lead: 'Solar Iconsを',
            accent: '統合する。',
        },
        intro: 'フレームワークパッケージ、単独のアセット、ワークフローツールから選びます。',
        documentation: 'ドキュメント',
        github: 'GitHubリポジトリ',
        npm: 'NPMパッケージ',
        versions: title => `${title}パッケージのバージョン`,
        links: title => `${title}のリンク`,
        registryTooltip: label => label,
        status: {
            released: 'リリース済み',
            'in-progress': '開発中',
            'coming-soon': '近日公開',
            'not-started': '未開始',
            abandoned: '放棄',
            deprecated: '非推奨',
            maintenance: 'メンテナンス中',
            new: '新規',
        },
    },
    community: {
        heading: {
            lead: '開発者のために作られ、',
            accent: '丁寧に保守されています。',
        },
        intro: 'クリーンなパッケージ、より良い検索、そしてSolar Iconsをプロジェクトで使いやすくする開発者向けツールを届けます。役に立ったら、GitHubでのスターがプロジェクトの成長を支えます。',
        stats: {
            downloads: '週間npmダウンロード数',
            icons: 'アイコン総数',
            packages: 'パッケージ総数',
        },
        missingIcon: 'アイコンが足りない？',
        requestIt: 'リクエストする',
    },
    aiTools: {
        heading: {
            lead: 'エージェントに',
            accent: '正しいアイコンを。',
        },
        intro: 'フレームワークのパッケージをインストールし、MCP、Skill、CLIで正確な名前とインポートを見つけます。',
        action: 'AIツールを探索',
        cards: {
            mcp: 'Cursor、Claude、コーディングエージェント向けのカタログへの直接アクセス。',
            skill: 'フレームワークを意識したインポートルールと、正確なアイコン照合。',
            cli: 'ターミナルでの即時検索とコードスニペットの生成。',
        },
    },
    heroRotation: {
        strokeWidth: 'ストローク幅',
        primary: 'プライマリ',
        duotone: 'Duotone',
        changeCategoryLabel: current => `アイコンのカテゴリを変更（現在：${current}）`,
        changeStyleLabel: current => `アイコンのスタイルを変更（現在：${current}）`,
    },
}

export default copy
