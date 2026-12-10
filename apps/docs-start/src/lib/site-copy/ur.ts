import type { SiteCopy } from './types'

const copy: SiteCopy = {
    nav: {
        documentation: 'دستاویزات',
        exploreIcons: 'آئیکونز دیکھیں',
        blog: 'بلاگ',
    },
    header: {
        navigationMenu: 'نیویگیشن مینو',
        primaryNavigation: 'مرکزی نیویگیشن',
        home: 'Solar Icons کا ہوم پیج',
        openNavigation: 'نیویگیشن کھولیں',
        closeNavigation: 'نیویگیشن بند کریں',
        toggleTheme: 'تھیم تبدیل کریں',
        search: 'تلاش',
    },
    languageMenu: {
        label: 'زبان تبدیل کریں',
    },
    version: {
        body: 'آپ v1 دستاویزات دیکھ رہے ہیں۔ Solar Icons v2 اب مستحکم ہے اور CSS متغیرات، بلٹ ان Duotone اور ہر فریم ورک کے لیے ایک پیکج لاتا ہے۔',
        cta: 'v2 دیکھیں',
    },
    github: {
        label: stars => `GitHub پر Solar Icons، ${stars} اسٹارز`,
    },
    notFound: {
        body: 'یہ صفحہ موجود نہیں ہے۔',
        back: 'ہوم پیج پر واپس جائیں',
    },
    share: {
        share: 'شیئر کریں',
        copied: 'کاپی ہو گیا ہے',
    },
    rate: {
        question: 'یہ گائیڈ کیسی ہے؟',
        good: 'اچھا',
        bad: 'برا',
        thanks: 'آپ کی رائے کے لیے شکریہ!',
        viewOnGitHub: 'GitHub پر دیکھیں',
        again: 'دوبارہ بھیجیں',
        placeholder: 'اپنی رائے لکھیں…',
        submit: 'بھیجیں',
    },
    footer: {
        bottomText: year =>
            `© ${year} Solar Icons۔ کوڈ MIT لائسنس کے تحت ہے اور آئیکونز CC BY 4.0 (480 Design) لائسنس کے تحت ہیں`,
        labels: {
            Documentation: 'دستاویزات',
            Community: 'کمیونٹی',
            Resources: 'وسائل',
            'Other projects': 'دیگر پراجیکٹس',
            'Request an icon': 'آئیکون کی درخواست کریں',
            Contribute: 'تعاون کریں',
            Issues: 'مسائل',
            'Figma library': 'Figma لائبریری',
            'Figma plugin': 'Figma پلگ ان',
            License: 'لائسنس',
            Changelog: 'تبدیلیوں کا ریکارڈ',
        },
    },
    blog: {
        title: 'بلاگ',
        description: 'Solar Icons، انٹرفیس ڈیزائن اور ڈیولپمنٹ کے بارے میں مضامین۔',
        filterArticles: 'مضامین فلٹر کریں',
        all: 'سب',
        noArticles: 'کوئی مضمون نہیں ملا۔',
        viewAll: 'تمام مضامین دیکھیں',
        backToBlog: 'بلاگ پر واپس جائیں',
        moreArticles: 'مزید مضامین',
        readDocs: 'دستاویزات پڑھیں',
        keepReading: 'پڑھتے رہیں',
        readArticle: 'مضمون پڑھیں',
        draft: 'ڈرافٹ صرف ڈیولپمنٹ ماحول میں نظر آتا ہے۔',
        draftBadge: 'ڈرافٹ',
        latestArticles: 'تازہ ترین مضامین',
        tags: {
            'Icon systems': 'آئیکون سسٹمز',
            'Design systems': 'ڈیزائن سسٹمز',
            Licensing: 'لائسنسنگ',
        },
    },
}

export default copy
