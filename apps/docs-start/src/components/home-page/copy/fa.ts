import { catalogStats } from '~generated/utils'

import type { HomeCopy } from './types'

const copy: HomeCopy = {
    hero: {
        title: {
            part1: 'Solar Icons برای',
            part2: 'فریم‌ورک‌های مدرن',
        },
        content: `${catalogStats.formattedIconCount} آیکون یکتا در شش استایل، بسته‌بندی‌شده برای فریم‌ورک‌های مدرن وب و موبایل.`,
        exploreIcons: 'کاوش آیکون‌ها',
        getStarted: 'شروع کنید',
    },
    features: {
        heading: {
            lead: 'ساخته‌شده برای',
            accent: 'همه',
        },
        intro: 'مجموعه‌ای کامل از آیکون‌ها با شش استایل بصری، پکیج‌های نیتیو برای فریم‌ورک‌های فرانت‌اند، تایپینگ‌های تکمیل خودکار و مستنداتی آماده برای هوش مصنوعی.',
        cards: {
            explorer: {
                title: 'کاوش و جستجو',
                description:
                    'بیش از 1,200 آیکون را بر اساس دسته‌بندی فیلتر کنید، با کلمه‌های کلیدی جستجو کنید، اندازه و ضخامت خط‌ها را تنظیم کنید و اسنیپت کد برای React، Svelte، Vue و غیره کپی کنید.',
                action: 'جستجو',
            },
            packages: {
                title: 'پکیج‌های نیتیو فریم‌ورک',
                description:
                    'یک پکیج برای هر فریم‌ورک، به‌صورت نیتیو ساخته شده و هیچ لایه واسطی ندارد.',
                action: 'پکیج‌ها',
            },
            styles: {
                title: 'شش استایل بصری',
                description: 'هر آیکون در شش استایل ارائه می‌شود، از خط‌های ظریف تا شکل‌های توپر.',
            },
            aiDocs: {
                title: 'مستندات آماده برای هوش مصنوعی',
                description:
                    'شامل فایل‌های زمینه llms.txt و llms-full.txt برای ایجنت‌های هوش مصنوعی است. هر صفحه‌ای را به‌صورت Markdown کپی کنید تا مستندات را در Claude، ChatGPT یا Cursor بارگذاری کنید.',
                action: 'مستندات',
            },
            dx: {
                title: 'تکمیل خودکار امن از نظر تایپ',
                description:
                    'در VS Code یا Cursor برای وزن آیکون‌ها و پارامترها پیشنهادهای تکمیل خودکار دریافت کنید. همچنین تایپینگ‌های JSDoc درون‌خطی و پیش‌نمایش با هایلایت نحوی دارد.',
            },
            figmaLibrary: {
                title: 'کتابخانه Figma',
                description: 'همه آیکون‌ها در هر شش استایل، به‌صورت کامپوننت‌های قابل ویرایش.',
                action: 'باز کردن کتابخانه',
            },
            figmaPlugin: {
                title: 'افزونه Figma',
                description: 'کاتالوگ را جستجو کنید و آیکون‌ها را بدون ترک Figma درج کنید.',
                action: 'دریافت افزونه',
            },
            framerPlugin: {
                title: 'افزونه Framer',
                description: 'کاتالوگ را جستجو کنید و آیکون‌ها را بدون ترک Framer درج کنید.',
                action: 'دریافت افزونه',
            },
            webflowPlugin: {
                title: 'برنامه Webflow',
                comingSoon: 'به‌زودی',
                unavailable: 'هنوز در دسترس نیست',
            },
        },
        explorerPreview: {
            lightAlt: 'کاوشگر Solar Icons در حالت روشن',
            darkAlt: 'کاوشگر Solar Icons در حالت تاریک',
        },
        stylesCarousel:
            'هر آیکون در شش استایل خودش، یکی پس از دیگری. با کلیدهای جهت‌دار جابه‌جا شوید.',
        figmaLibraryPreview: 'فایل Figma پر از آیکون‌های Solar',
        figmaLibraryFile: '/ کتابخانه',
        pluginPreview: 'افزونه Solar Icons: با تایپ یک کلمه، آیکون‌های مطابق نمایش داده می‌شوند.',
        pluginSearch: 'جستجوی آیکون‌ها',
        docsPreview: {
            copyMarkdown: 'کپی Markdown',
            open: 'باز کردن',
            openInGithub: 'باز کردن در GitHub',
            viewAsMarkdown: 'مشاهده به‌صورت Markdown',
            openInScira: 'باز کردن در Scira AI',
            openInChatgpt: 'باز کردن در ChatGPT',
            openInClaude: 'باز کردن در Claude',
            openInCursor: 'باز کردن در Cursor',
        },
    },
    packages: {
        heading: {
            lead: 'یکپارچه کنید',
            accent: 'Solar Icons.',
        },
        intro: 'یک پکیج فریم‌ورک، دارایی مستقل یا ابزار ورک‌فلو را انتخاب کنید.',
        documentation: 'مستندات',
        github: 'مخزن GitHub',
        npm: 'پکیج NPM',
        versions: title => `نسخه‌های پکیج ${title}`,
        links: title => `لینک‌های ${title}`,
        registryTooltip: label => label,
        status: {
            released: 'منتشرشده',
            'in-progress': 'در حال انجام',
            'coming-soon': 'به‌زودی',
            'not-started': 'شروع نشده',
            abandoned: 'رهاشده',
            deprecated: 'منسوخ',
            maintenance: 'در حال نگهداری',
            new: 'جدید',
        },
    },
    community: {
        heading: {
            lead: 'ساخته‌شده برای توسعه‌دهندگان.',
            accent: 'با دقت نگهداری می‌شود.',
        },
        intro: 'پکیج‌های تمیز، جستجوی بهبودیافته و ابزارهای توسعه‌دهنده‌محور استفاده از Solar Icons را در پروژه‌های شما آسان‌تر می‌کنند. اگر برایتان مفید است، یک ستاره در GitHub به رشد پروژه کمک می‌کند.',
        stats: {
            downloads: 'دانلودهای هفتگی npm',
            icons: 'مجموع آیکون‌ها',
            packages: 'مجموع پکیج‌ها',
        },
        missingIcon: 'آیکون موردنظرتان را ندارید؟',
        requestIt: 'درخواست آیکون',
    },
    aiTools: {
        heading: {
            lead: 'به ایجنت خود',
            accent: 'آیکون‌های مناسب بدهید.',
        },
        intro: 'پکیج فریم‌ورک خود را نصب کنید، سپس با MCP، Skill یا CLI نام‌ها و ایمپورت‌های دقیق را پیدا کنید.',
        action: 'کاوش ابزارهای هوش مصنوعی',
        cards: {
            mcp: 'دسترسی مستقیم به کاتالوگ برای Cursor، Claude و ایجنت‌های کدنویسی.',
            skill: 'قواعد ایمپورت آگاه از فریم‌ورک و تطبیق دقیق آیکون‌ها.',
            cli: 'جستجوی فوری در ترمینال و تولید اسنیپت مختص فریم‌ورک.',
        },
    },
    heroRotation: {
        strokeWidth: 'ضخامت خط',
        primary: 'اصلی',
        duotone: 'Duotone',
        changeCategoryLabel: current => `تغییر دسته‌بندی آیکون، در حال حاضر ${current}`,
        changeStyleLabel: current => `تغییر استایل آیکون، در حال حاضر ${current}`,
    },
}

export default copy
