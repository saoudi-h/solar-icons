import type { SiteCopy } from './types'

const copy: SiteCopy = {
    nav: {
        documentation: '文档',
        exploreIcons: '浏览图标',
        blog: '博客',
    },
    header: {
        navigationMenu: '导航菜单',
        primaryNavigation: '主导航',
        home: 'Solar Icons 首页',
        openNavigation: '打开导航',
        closeNavigation: '关闭导航',
        toggleTheme: '切换主题',
        search: '搜索',
    },
    languageMenu: {
        label: '切换语言',
    },
    version: {
        body: '您正在查看 v1 文档。Solar Icons v2 已稳定，提供 CSS 变量、内置双色以及每个框架一个包。',
        cta: '了解 v2',
    },
    github: {
        label: stars => `GitHub 上的 Solar Icons，${stars} 颗星`,
    },
    notFound: {
        body: '该页面不存在。',
        back: '返回首页',
    },
    share: {
        share: '分享',
        copied: '链接已复制',
    },
    rate: {
        question: '本指南对您有帮助吗？',
        good: '有帮助',
        bad: '没帮助',
        thanks: '感谢您的反馈！',
        viewOnGitHub: '在 GitHub 查看',
        again: '再次提交',
        placeholder: '留下您的反馈…',
        submit: '提交',
    },
    footer: {
        bottomText: year => `© ${year} Solar Icons。代码采用 MIT 许可。图标出自 480 Design（CC BY 4.0）。`,
        labels: {
            Documentation: '文档',
            Community: '社区',
            Resources: '资源',
            'Other projects': '其他项目',
            'Request an icon': '请求一个图标',
            Contribute: '参与贡献',
            Issues: '问题',
            'Figma library': 'Figma 库',
            'Figma plugin': 'Figma 插件',
            License: '许可证',
            Changelog: '发布记录',
        },
    },
    blog: {
        title: '博客',
        description: '关于 Solar Icons、界面设计与开发的文章。',
        filterArticles: '筛选文章',
        all: '全部',
        noArticles: '未找到文章。',
        viewAll: '查看全部文章',
        backToBlog: '返回博客',
        moreArticles: '更多文章',
        readDocs: '阅读文档',
        keepReading: '继续阅读',
        readArticle: '阅读文章',
        draft: '开发中可见的草稿。',
        draftBadge: '草稿',
        latestArticles: '最新文章',
        tags: {
            'Icon systems': '图标系统',
            'Design systems': '设计系统',
            Licensing: '许可',
        },
    },
}

export default copy
