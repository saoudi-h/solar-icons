import { catalogStats } from '~generated/utils'

import type { HomeCopy } from './types'

const copy: HomeCopy = {
    hero: {
        title: {
            part1: 'Solar Icons，专为',
            part2: '现代框架打造',
        },
        content: `${catalogStats.formattedIconCount} 个独特图标，六种风格，为现代 Web 与移动框架打包完成。`,
        exploreIcons: '浏览图标',
        getStarted: '快速开始',
    },
    features: {
        heading: {
            lead: '为所有人',
            accent: '而打造',
        },
        intro: '一套完整的图标库，包含六种视觉风格、各框架的原生包、带类型的自动补全，以及为 AI 准备的文档。',
        cards: {
            explorer: {
                title: '浏览与搜索',
                description:
                    '按类别筛选 1,200 多个图标，按关键词搜索，调整大小与粗细，并复制 React、Svelte、Vue 等的代码片段。',
                action: '搜索',
            },
            packages: {
                title: '各框架原生包',
                description: '每个框架一个包，原生构建。没有额外的包装层。',
                action: '包',
            },
            styles: {
                title: '六种视觉风格',
                description: '每个图标都有六种风格，从细线条到实心形状。',
            },
            aiDocs: {
                title: 'AI 就绪文档',
                description:
                    '包含面向 AI 智能体的上下文文件 llms.txt 与 llms-full.txt。将任意页面复制为 Markdown，即可在 Claude、ChatGPT 或 Cursor 中加载。',
                action: '文档',
            },
            dx: {
                title: '带类型的自动补全',
                description:
                    '在 VS Code 或 Cursor 中为图标粗细提供自动补全建议。附带行内 JSDoc 和带语法高亮的代码预览。',
            },
            figmaLibrary: {
                title: 'Figma 库',
                description: '每个图标、全部六种风格，都以可编辑组件的形式提供。',
                action: '打开库',
            },
            figmaPlugin: {
                title: 'Figma 插件',
                description: '在目录中搜索，无需离开 Figma 即可插入图标。',
                action: '获取插件',
            },
            framerPlugin: {
                title: 'Framer 插件',
                description: '在目录中搜索，无需离开 Framer 即可插入图标。',
                action: '获取插件',
            },
            webflowPlugin: {
                title: 'Webflow 应用',
                comingSoon: '即将上线',
                unavailable: '尚未开放',
            },
        },
        explorerPreview: {
            lightAlt: '浅色模式下的 Solar Icons 浏览器',
            darkAlt: '深色模式下的 Solar Icons 浏览器',
        },
        stylesCarousel: '每个图标的六种风格依次展示。用方向键切换。',
        figmaLibraryPreview: '装满 Solar 图标的 Figma 文件',
        figmaLibraryFile: '/ 库',
        pluginPreview: 'Solar Icons 插件：输入词语即可看到图标',
        pluginSearch: '搜索图标',
        docsPreview: {
            copyMarkdown: '复制 Markdown',
            open: '打开',
            openInGithub: '在 GitHub 中打开',
            viewAsMarkdown: '以 Markdown 查看',
            openInScira: '在 Scira AI 中打开',
            openInChatgpt: '在 ChatGPT 中打开',
            openInClaude: '在 Claude 中打开',
            openInCursor: '在 Cursor 中打开',
        },
    },
    packages: {
        heading: {
            lead: '集成',
            accent: 'Solar Icons。',
        },
        intro: '选择框架包、独立资源或工作流工具。',
        documentation: '文档',
        github: 'GitHub 仓库',
        npm: 'NPM 包',
        versions: title => `${title} 包版本`,
        links: title => `${title} 链接`,
        registryTooltip: label => label,
        status: {
            released: '已发布',
            'in-progress': '进行中',
            'coming-soon': '即将推出',
            'not-started': '尚未开始',
            abandoned: '已放弃',
            deprecated: '已弃用',
            maintenance: '维护中',
            new: '新增',
        },
    },
    community: {
        heading: {
            lead: '为开发者而建，',
            accent: '用心维护。',
        },
        intro: '干净的包、更好的搜索，以及让 Solar Icons 在项目中更易用的开发者工具。如果它对您有帮助，在 GitHub 上点一颗星能帮助项目成长。',
        stats: {
            downloads: 'npm 周下载量',
            icons: '图标总数',
            packages: '包总数',
        },
        missingIcon: '缺一个图标？',
        requestIt: '提出请求',
    },
    aiTools: {
        heading: {
            lead: '给你的智能体',
            accent: '正确的图标。',
        },
        intro: '安装框架对应的包，使用 MCP、Skill 或 CLI 找到精确的名称与导入。',
        action: '探索 AI 工具',
        cards: {
            mcp: '为 Cursor、Claude 和编程智能体提供目录直达访问。',
            skill: '框架感知的导入规则与精确的图标匹配。',
            cli: '终端即时搜索与代码片段生成。',
        },
    },
    heroRotation: {
        strokeWidth: '描边宽度',
        primary: '主色',
        duotone: '双色',
        changeCategoryLabel: current => `更改图标类别，当前为${current}`,
        changeStyleLabel: current => `更改图标样式，当前为${current}`,
    },
}

export default copy
