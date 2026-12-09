import type { SiteCopy } from './types'

const copy: SiteCopy = {
    nav: {
        documentation: 'الوثائق',
        exploreIcons: 'استكشاف الأيقونات',
        blog: 'المدونة',
    },
    header: {
        navigationMenu: 'قائمة التنقل',
        primaryNavigation: 'التنقل الرئيسي',
        home: 'الصفحة الرئيسية لـ Solar Icons',
        openNavigation: 'فتح التنقل',
        closeNavigation: 'إغلاق التنقل',
        toggleTheme: 'تبديل المظهر',
        search: 'بحث',
    },
    languageMenu: {
        label: 'تغيير اللغة',
    },
    version: {
        body: 'أنت تتصفح وثائق v1. أصبح Solar Icons v2 مستقرًا الآن ويقدّم متغيرات CSS وDuotone مدمجًا وحزمة واحدة لكل إطار عمل.',
        cta: 'استكشاف v2',
    },
    github: {
        label: stars => `Solar Icons على GitHub، ${stars} نجمة`,
    },
    notFound: {
        body: 'هذه الصفحة غير موجودة.',
        back: 'العودة إلى الصفحة الرئيسية',
    },
    share: {
        share: 'مشاركة',
        copied: 'تم النسخ',
    },
    rate: {
        question: 'كيف وجدت هذا الدليل؟',
        good: 'جيد',
        bad: 'سيئ',
        thanks: 'شكرًا لملاحظاتك!',
        viewOnGitHub: 'العرض على GitHub',
        again: 'الإرسال مرة أخرى',
        placeholder: 'اترك ملاحظاتك...',
        submit: 'إرسال',
    },
    footer: {
        bottomText: year =>
            `© ${year} Solar Icons. الكود مرخص بموجب MIT. الأيقونات من 480 Design (CC BY 4.0).`,
        labels: {
            Documentation: 'الوثائق',
            Community: 'المجتمع',
            Resources: 'الموارد',
            'Other projects': 'مشاريع أخرى',
            'Request an icon': 'اطلب أيقونة',
            Contribute: 'ساهم',
            Issues: 'المشاكل',
            'Figma library': 'مكتبة Figma',
            'Figma plugin': 'إضافة Figma',
            License: 'الترخيص',
            Changelog: 'سجل التغييرات',
        },
    },
    blog: {
        title: 'المدونة',
        description: 'مقالات حول Solar Icons وتصميم الواجهات والتطوير.',
        filterArticles: 'تصفية المقالات',
        all: 'الكل',
        noArticles: 'لا توجد مقالات.',
        viewAll: 'عرض جميع المقالات',
        backToBlog: 'العودة إلى المدونة',
        moreArticles: 'مقالات أخرى',
        readDocs: 'قراءة الوثائق',
        keepReading: 'متابعة القراءة',
        readArticle: 'قراءة المقال',
        draft: 'مسودة مرئية في التطوير.',
        draftBadge: 'مسودة',
        latestArticles: 'أحدث المقالات',
        tags: {},
    },
}

export default copy
