import { catalogStats } from '~generated/utils'

import type { HomeCopy } from './types'

const copy: HomeCopy = {
    hero: {
        title: {
            part1: 'Solar Icons کے لیے',
            part2: 'جدید فریم ورکس',
        },
        content: `${catalogStats.formattedIconCount} منفرد آئیکونز چھ اسٹائلز میں، جدید ویب اور موبائل فریم ورکس کے لیے پیک کیے گئے ہیں۔`,
        exploreIcons: 'آئیکونز دیکھیں',
        getStarted: 'شروع کریں',
    },
    features: {
        heading: {
            lead: 'بنایا گیا ہے',
            accent: 'ہر کسی کے لیے',
        },
        intro: 'چھ بصری اسٹائلز، نیٹو فرنٹ اینڈ فریم ورک پیکجز، آٹو کمپلیٹ ٹائپنگز اور AI کے لیے تیار دستاویزات کے ساتھ آئیکونز کا مکمل سیٹ۔',
        cards: {
            explorer: {
                title: 'دریافت کریں اور تلاش کریں',
                description:
                    'زمرے کے حساب سے 1,200+ آئیکونز فلٹر کریں، کلیدی الفاظ سے تلاش کریں، سائز اور اسٹروک کی موٹائی تبدیل کریں، اور React، Svelte، Vue وغیرہ کے لیے کوڈ اسنیپٹس کاپی کریں۔',
                action: 'تلاش کریں',
            },
            packages: {
                title: 'نیٹو فریم ورک پیکجز',
                description:
                    'ہر فریم ورک کے لیے ایک پیکج، نیٹو طریقے سے بنایا گیا ہے۔ کوئی ریپر تہہ نہیں ہے۔',
                action: 'پیکجز',
            },
            styles: {
                title: 'چھ بصری اسٹائلز',
                description: 'ہر آئیکون چھ اسٹائلز میں آتا ہے، ہلکی لکیروں سے لے کر ٹھوس اشکال تک۔',
            },
            aiDocs: {
                title: 'AI کے لیے تیار دستاویزات',
                description:
                    'AI ایجنٹس کے لیے llms.txt اور llms-full.txt سیاق و سباق فائلیں شامل ہیں۔ Claude، ChatGPT یا Cursor میں دستاویزات لوڈ کرنے کے لیے کسی بھی صفحے کو Markdown کے طور پر کاپی کریں۔',
                action: 'دستاویزات',
            },
            dx: {
                title: 'ٹائپ سیف آٹو کمپلیٹ',
                description:
                    'VS Code یا Cursor میں آئیکون ویٹس اور پیرامیٹرز کے لیے آٹو کمپلیٹ تجاویز حاصل کریں۔ اس میں ان لائن JSDoc ٹائپنگز اور سنٹیکس ہائی لائٹڈ پریویوز شامل ہیں۔',
            },
            figmaLibrary: {
                title: 'Figma لائبریری',
                description: 'ہر آئیکون، چھ کے چھ اسٹائلز میں، قابلِ تدوین کمپوننٹس کے طور پر۔',
                action: 'لائبریری کھولیں',
            },
            figmaPlugin: {
                title: 'Figma پلگ ان',
                description: 'Figma چھوڑے بغیر کیٹلاگ میں تلاش کریں اور آئیکونز داخل کریں۔',
                action: 'پلگ ان حاصل کریں',
            },
            framerPlugin: {
                title: 'Framer پلگ ان',
                description: 'Framer چھوڑے بغیر کیٹلاگ میں تلاش کریں اور آئیکونز داخل کریں۔',
                action: 'پلگ ان حاصل کریں',
            },
            webflowPlugin: {
                title: 'Webflow ایپ',
                comingSoon: 'جلد آ رہا ہے',
                unavailable: 'ابھی دستیاب نہیں',
            },
        },
        explorerPreview: {
            lightAlt: 'Solar Icons ایکسپلورر لائٹ موڈ',
            darkAlt: 'Solar Icons ایکسپلورر ڈارک موڈ',
        },
        stylesCarousel:
            'ہر آئیکون اپنے چھ اسٹائلز میں، ایک کے بعد ایک۔ منتقل ہونے کے لیے تیر والی کیز استعمال کریں۔',
        figmaLibraryPreview: 'Solar آئیکونز سے بھری ہوئی Figma فائل',
        figmaLibraryFile: '/ لائبریری',
        pluginPreview: 'Solar Icons پلگ ان: کوئی لفظ ٹائپ کریں تو مماثل آئیکونز نظر آتے ہیں',
        pluginSearch: 'آئیکونز تلاش کریں',
        docsPreview: {
            copyMarkdown: 'Markdown کاپی کریں',
            open: 'کھولیں',
            openInGithub: 'GitHub میں کھولیں',
            viewAsMarkdown: 'Markdown کے طور پر دیکھیں',
            openInScira: 'Scira AI میں کھولیں',
            openInChatgpt: 'ChatGPT میں کھولیں',
            openInClaude: 'Claude میں کھولیں',
            openInCursor: 'Cursor میں کھولیں',
        },
    },
    packages: {
        heading: {
            lead: 'شامل کریں',
            accent: 'Solar Icons.',
        },
        intro: 'فریم ورک پیکج، اسٹینڈ الون ایسٹ یا ورک فلو ٹول منتخب کریں۔',
        documentation: 'دستاویزات',
        github: 'GitHub ریپازٹری',
        npm: 'NPM پیکج',
        versions: title => `${title} پیکج ورژنز`,
        links: title => `${title} لنکس`,
        registryTooltip: label => label,
        status: {
            released: 'جاری کر دیا گیا',
            'in-progress': 'جاری ہے',
            'coming-soon': 'جلد آ رہا ہے',
            'not-started': 'شروع نہیں ہوا',
            abandoned: 'ترک کر دیا گیا',
            deprecated: 'متروک',
            maintenance: 'دیکھ بھال جاری ہے',
            new: 'نیا',
        },
    },
    community: {
        heading: {
            lead: 'ڈیولپرز کے لیے بنایا گیا ہے۔',
            accent: 'احتیاط سے دیکھ بھال کی جاتی ہے۔',
        },
        intro: 'صاف ستھرے پیکجز، بہتر تلاش اور ڈیولپر دوست ٹولز آپ کے پراجیکٹس میں Solar Icons استعمال کرنا آسان بناتے ہیں۔ اگر آپ کو یہ مفید لگے تو GitHub پر اسٹار دینے سے پراجیکٹ کو بڑھنے میں مدد ملتی ہے۔',
        stats: {
            downloads: 'ہفتہ وار npm ڈاؤن لوڈز',
            icons: 'کل آئیکونز',
            packages: 'کل پیکجز',
        },
        missingIcon: 'مطلوبہ آئیکون نہیں مل رہا؟',
        requestIt: 'درخواست کریں',
    },
    aiTools: {
        heading: {
            lead: 'اپنے ایجنٹ کو',
            accent: 'درست آئیکونز دیں۔',
        },
        intro: 'اپنے فریم ورک کا پیکج انسٹال کریں، پھر MCP، Skill یا CLI استعمال کر کے درست نام اور امپورٹس تلاش کریں۔',
        action: 'AI ٹولز دیکھیں',
        cards: {
            mcp: 'Cursor، Claude اور کوڈنگ ایجنٹس کے لیے کیٹلاگ تک براہ راست رسائی۔',
            skill: 'فریم ورک سے آگاہ امپورٹ قواعد اور درست آئیکون میچنگ۔',
            cli: 'فوری ٹرمینل تلاش اور فریم ورک اسنیپٹ بنانا۔',
        },
    },
    heroRotation: {
        strokeWidth: 'اسٹروک کی موٹائی',
        primary: 'بنیادی',
        duotone: 'Duotone',
        changeCategoryLabel: current => `آئیکون زمرہ تبدیل کریں، فی الحال ${current}`,
        changeStyleLabel: current => `آئیکون اسٹائل تبدیل کریں، فی الحال ${current}`,
    },
}

export default copy
