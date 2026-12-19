import type { SiteCopy } from './types'

const copy: SiteCopy = {
    nav: {
        documentation: '文件',
        exploreIcons: '瀏覽圖示',
        blog: '部落格',
    },
    header: {
        navigationMenu: '導覽選單',
        primaryNavigation: '主導覽',
        home: 'Solar Icons 首頁',
        openNavigation: '開啟導覽',
        closeNavigation: '關閉導覽',
        toggleTheme: '切換主題',
        search: '搜尋',
    },
    languageMenu: {
        label: '切換語言',
    },
    version: {
        body: '你正在閱讀 v1 文件。Solar Icons v2 穩定版已推出，支援 CSS 變數、內建雙色效果，並為各框架提供獨立套件。',
        cta: '瞭解 v2',
    },
    github: {
        label: stars => `GitHub 上的 Solar Icons，${stars} 顆星`,
    },
    notFound: {
        body: '這個頁面不存在。',
        back: '返回首頁',
    },
    share: {
        share: '分享',
        copied: '連結已複製',
    },
    rate: {
        question: '這份指南對你有幫助嗎？',
        good: '有幫助',
        bad: '沒幫助',
        thanks: '感謝你的意見！',
        viewOnGitHub: '在 GitHub 檢視',
        again: '再次送出',
        placeholder: '留下你的意見…',
        submit: '送出',
    },
    footer: {
        bottomText: year =>
            `© ${year} Solar Icons。程式碼採用 MIT 授權。圖示出自 480 Design（CC BY 4.0）。`,
        labels: {
            Documentation: '文件',
            Community: '社群',
            Resources: '資源',
            'Other projects': '其他專案',
            'Request an icon': '許願新圖示',
            Contribute: '參與貢獻',
            Issues: '問題',
            'Figma library': 'Figma 組件庫',
            'Figma plugin': 'Figma 外掛程式',
            License: '授權條款',
            Changelog: '更新紀錄',
        },
    },
    blog: {
        title: '部落格',
        description: '關於 Solar Icons、介面設計與開發的文章。',
        filterArticles: '篩選文章',
        all: '全部',
        noArticles: '找不到文章。',
        viewAll: '檢視全部文章',
        backToBlog: '返回部落格',
        moreArticles: '更多文章',
        readDocs: '閱讀文件',
        keepReading: '繼續閱讀',
        readArticle: '閱讀文章',
        draft: '僅在開發環境顯示的草稿。',
        draftBadge: '草稿',
        latestArticles: '最新文章',
        tags: {
            'Icon systems': '圖示系統',
            'Design systems': '設計系統',
            Licensing: '授權',
        },
    },
}

export default copy
