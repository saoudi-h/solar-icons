import { catalogStats } from '~generated/utils'

import type { HomeCopy } from './types'

const copy: HomeCopy = {
    hero: {
        title: {
            part1: 'Solar Icons لأطر عمل',
            part2: 'حديثة',
        },
        content: `${catalogStats.formattedIconCount} أيقونة فريدة في ستة أنماط، مُعدّة لأطر عمل الويب والجوال الحديثة.`,
        exploreIcons: 'استكشاف الأيقونات',
        getStarted: 'ابدأ الآن',
    },
    features: {
        heading: {
            lead: 'مُصمّم من أجل',
            accent: 'الجميع',
        },
        intro: 'مجموعة أيقونات كاملة بستة أنماط بصرية وحزم أصلية لأطر عمل الواجهات الأمامية وإكمال تلقائي بأنواع آمنة ووثائق جاهزة للذكاء الاصطناعي.',
        cards: {
            explorer: {
                title: 'استكشاف وبحث',
                description:
                    'رشّح أكثر من 1,200 أيقونة حسب الفئة، وابحث بالكلمات المفتاحية، واضبط الحجم والأوزان، وانسخ مقتطفات الكود لـ React وSvelte وVue وغيرها.',
                action: 'بحث',
            },
            packages: {
                title: 'حزم أطر عمل أصلية',
                description: 'حزمة واحدة لكل إطار عمل، مبنية بشكل أصلي. بدون طبقة تجريد.',
                action: 'الحزم',
            },
            styles: {
                title: 'ستة أنماط بصرية',
                description: 'كل أيقونة متوفرة بستة أنماط، من الخطوط الخفيفة إلى الأشكال المصمتة.',
            },
            aiDocs: {
                title: 'وثائق جاهزة للذكاء الاصطناعي',
                description:
                    'تتضمن ملفي سياق llms.txt وllms-full.txt لوكلاء الذكاء الاصطناعي. انسخ أي صفحة بصيغة Markdown لتحميل الوثائق في Claude أو ChatGPT أو Cursor.',
                action: 'الوثائق',
            },
            dx: {
                title: 'إكمال تلقائي آمن الأنواع',
                description:
                    'احصل على اقتراحات الإكمال التلقائي لأوزان الأيقونات ومعاملاتها في VS Code أو Cursor. تتضمن أنواع JSDoc مدمجة ومعاينات ملوّنة لبناء الجملة.',
            },
            figmaLibrary: {
                title: 'مكتبة Figma',
                description: 'كل أيقونة بجميع الأنماط الستة، كمكونات قابلة للتحرير.',
                action: 'فتح المكتبة',
            },
            figmaPlugin: {
                title: 'إضافة Figma',
                description: 'ابحث في الكتالوج وأدرج الأيقونات دون مغادرة Figma.',
                action: 'الحصول على الإضافة',
            },
            framerPlugin: {
                title: 'إضافة Framer',
                description: 'ابحث في الكتالوج وأدرج الأيقونات دون مغادرة Framer.',
                action: 'الحصول على الإضافة',
            },
            webflowPlugin: {
                title: 'تطبيق Webflow',
                comingSoon: 'قريبًا',
                unavailable: 'غير متاح بعد',
            },
        },
        explorerPreview: {
            lightAlt: 'مستكشف Solar Icons بالوضع الفاتح',
            darkAlt: 'مستكشف Solar Icons بالوضع الداكن',
        },
        stylesCarousel: 'كل أيقونة بأنماطها الستة، واحدًا تلو الآخر. استخدم مفاتيح الأسهم للتنقل.',
        figmaLibraryPreview: 'ملف Figma مليء بأيقونات Solar',
        figmaLibraryFile: '/ مكتبة',
        pluginPreview: 'إضافة Solar Icons: كتابة كلمة تُظهر الأيقونات المطابقة',
        pluginSearch: 'بحث الأيقونات',
        docsPreview: {
            copyMarkdown: 'نسخ Markdown',
            open: 'فتح',
            openInGithub: 'الفتح في GitHub',
            viewAsMarkdown: 'العرض بصيغة Markdown',
            openInScira: 'الفتح في Scira AI',
            openInChatgpt: 'الفتح في ChatGPT',
            openInClaude: 'الفتح في Claude',
            openInCursor: 'الفتح في Cursor',
        },
    },
    packages: {
        heading: {
            lead: 'ادمج',
            accent: 'Solar Icons.',
        },
        intro: 'اختر حزمة إطار عمل أو أصلًا مستقلًا أو أداة سير عمل.',
        documentation: 'الوثائق',
        github: 'مستودع GitHub',
        npm: 'حزمة NPM',
        versions: title => `إصدارات حزمة ${title}`,
        links: title => `روابط ${title}`,
        registryTooltip: label => label,
        status: {
            released: 'تم الإصدار',
            'in-progress': 'قيد التنفيذ',
            'coming-soon': 'قادم قريبًا',
            'not-started': 'لم يبدأ بعد',
            abandoned: 'تم التخلي عنه',
            deprecated: 'مهمل',
            maintenance: 'صيانة',
            new: 'جديد',
        },
    },
    community: {
        heading: {
            lead: 'مُصمّم للمطورين.',
            accent: 'ويُصان بعناية.',
        },
        intro: 'حزم نظيفة وبحث مُحسّن وأدوات صديقة للمطورين لتسهيل استخدام Solar Icons في مشاريعك. إذا وجدته مفيدًا، فإن نجمة على GitHub تساعد المشروع على النمو.',
        stats: {
            downloads: 'تنزيلات npm الأسبوعية',
            icons: 'إجمالي الأيقونات',
            packages: 'إجمالي الحزم',
        },
        missingIcon: 'هل تفتقد أيقونة؟',
        requestIt: 'اطلبها',
    },
    aiTools: {
        heading: {
            lead: 'امنح وكيلك',
            accent: 'الأيقونات الصحيحة.',
        },
        intro: 'ثبّت الحزمة الخاصة بإطار عملك، ثم استخدم MCP أو Skill أو CLI للعثور على الأسماء والاستيرادات الدقيقة.',
        action: 'استكشاف أدوات الذكاء الاصطناعي',
        cards: {
            mcp: 'وصول مباشر إلى الكتالوج في Cursor وClaude ووكلاء البرمجة.',
            skill: 'قواعد استيراد واعية بإطار العمل ومطابقة دقيقة للأيقونات.',
            cli: 'بحث فوري في الطرفية وإنشاء مقتطفات كود للإطارات.',
        },
    },
    heroRotation: {
        strokeWidth: 'سُمك الخط',
        primary: 'الأساسي',
        duotone: 'Duotone',
        changeCategoryLabel: current => `تغيير فئة الأيقونة، حاليًا ${current}`,
        changeStyleLabel: current => `تغيير نمط الأيقونة، حاليًا ${current}`,
    },
}

export default copy
