import { catalogStats } from '~generated/utils'

import type { HomeCopy } from './types'

const copy: HomeCopy = {
    hero: {
        title: {
            part1: 'Solar Icons',
            part2: '專為現代框架設計',
        },
        content: `${catalogStats.formattedIconCount} 款圖示，每款都有六種風格，適用於各大網頁與行動開發框架。`,
        exploreIcons: '瀏覽圖示',
        getStarted: '快速開始',
    },
    features: {
        heading: {
            lead: '每個人都能',
            accent: '輕鬆上手',
        },
        intro: '六種圖示風格任你選，還有各框架的原生套件、型別提示與自動完成，以及 AI 可直接讀取的文件。',
        cards: {
            explorer: {
                title: '瀏覽與搜尋',
                description:
                    '依類別篩選或輸入關鍵字搜尋圖示，調整大小與粗細，再複製 React、Svelte、Vue 等框架的程式碼。',
                action: '搜尋',
            },
            packages: {
                title: '各框架的原生套件',
                description: '每個框架都有專屬的原生套件，無須額外封裝。',
                action: '套件',
            },
            styles: {
                title: '六種視覺風格',
                description: '每個圖示都有六種風格，從細線條到實心形狀。',
            },
            aiDocs: {
                title: 'AI 專用文件',
                description:
                    '提供 llms.txt 和 llms-full.txt 供 AI 代理讀取。也可以將任一頁複製成 Markdown，貼到 Claude、ChatGPT 或 Cursor。',
                action: '文件',
            },
            dx: {
                title: '型別提示與自動完成',
                description:
                    '在 VS Code 或 Cursor 設定圖示粗細時，編輯器會自動列出選項，並顯示 JSDoc 說明與語法醒目提示。',
            },
            figmaLibrary: {
                title: 'Figma 元件庫',
                description: '每款圖示的六種風格都能當作元件編輯。',
                action: '開啟元件庫',
            },
            figmaPlugin: {
                title: 'Figma 外掛程式',
                description: '直接在 Figma 搜尋並匯入圖示。',
                action: '取得外掛程式',
            },
            framerPlugin: {
                title: 'Framer 外掛程式',
                description: '直接在 Framer 搜尋並匯入圖示。',
                action: '取得外掛程式',
            },
            webflowPlugin: {
                title: 'Webflow 應用程式',
                comingSoon: '即將推出',
                unavailable: '尚未開放',
            },
        },
        explorerPreview: {
            lightAlt: '淺色模式下的 Solar Icons 瀏覽器',
            darkAlt: '深色模式下的 Solar Icons 瀏覽器',
        },
        stylesCarousel: '依序展示每款圖示的六種風格。可用方向鍵切換。',
        figmaLibraryPreview: '收錄 Solar 圖示的 Figma 檔案',
        figmaLibraryFile: '/ 元件庫',
        pluginPreview: 'Solar Icons 外掛程式：輸入詞語即可看到圖示',
        pluginSearch: '搜尋圖示',
        docsPreview: {
            copyMarkdown: '複製 Markdown',
            open: '開啟',
            openInGithub: '在 GitHub 中開啟',
            viewAsMarkdown: '以 Markdown 檢視',
            openInScira: '在 Scira AI 中開啟',
            openInChatgpt: '在 ChatGPT 中開啟',
            openInClaude: '在 Claude 中開啟',
            openInCursor: '在 Cursor 中開啟',
        },
    },
    packages: {
        heading: {
            lead: '整合',
            accent: 'Solar Icons。',
        },
        intro: '選擇適用的框架套件、獨立資源或開發工具。',
        documentation: '文件',
        github: 'GitHub 儲存庫',
        npm: 'npm 套件',
        versions: title => `${title} 套件版本`,
        links: title => `${title} 連結`,
        registryTooltip: label => label,
        status: {
            released: '已釋出',
            'in-progress': '進行中',
            'coming-soon': '即將推出',
            'not-started': '尚未開始',
            abandoned: '已放棄',
            deprecated: '已棄用',
            maintenance: '維護中',
            new: '新增',
        },
    },
    community: {
        heading: {
            lead: '專為開發者設計，',
            accent: '精心維護。',
        },
        intro: '我們持續精簡套件、改善搜尋功能，讓你更容易在專案中使用 Solar Icons。如果覺得好用，歡迎到 GitHub 給我們按顆星星！',
        stats: {
            downloads: 'npm 周下載量',
            icons: '圖示總數',
            packages: '套件總數',
        },
        missingIcon: '缺一個圖示？',
        requestIt: '提出需求',
    },
    aiTools: {
        heading: {
            lead: '讓 AI 代理',
            accent: '找到正確的圖示',
        },
        intro: '安裝適合你所用框架的套件，再用 MCP、Skill 或 CLI 查詢圖示名稱與匯入方式。',
        action: '探索 AI 工具',
        cards: {
            mcp: '讓 Cursor、Claude 和 AI 開發代理直接查詢圖示庫。',
            skill: '依照框架的匯入規則，找出符合需求的圖示。',
            cli: '在終端機中即時搜尋圖示、產生程式碼片段。',
        },
    },
    heroRotation: {
        strokeWidth: '線條寬度',
        primary: '主色',
        duotone: '雙色',
        changeCategoryLabel: current => `更改圖示類別，目前為${current}`,
        changeStyleLabel: current => `更改圖示樣式，目前為${current}`,
    },
}

export default copy
