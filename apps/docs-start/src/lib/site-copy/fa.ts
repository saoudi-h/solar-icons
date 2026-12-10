import type { SiteCopy } from './types'

const copy: SiteCopy = {
    nav: {
        documentation: 'مستندات',
        exploreIcons: 'کاوش آیکون‌ها',
        blog: 'وبلاگ',
    },
    header: {
        navigationMenu: 'منوی پیمایش',
        primaryNavigation: 'پیمایش اصلی',
        home: 'صفحه اصلی Solar Icons',
        openNavigation: 'باز کردن پیمایش',
        closeNavigation: 'بستن پیمایش',
        toggleTheme: 'تغییر تم',
        search: 'جستجو',
    },
    languageMenu: {
        label: 'تغییر زبان',
    },
    version: {
        body: 'شما در حال مشاهده مستندات v1 هستید. Solar Icons v2 اکنون پایدار است و متغیرهای CSS، پشتیبانی داخلی از Duotone و یک پکیج مجزا برای هر فریم‌ورک را ارائه می‌دهد.',
        cta: 'کاوش v2',
    },
    github: {
        label: stars => `Solar Icons در GitHub، ${stars} ستاره`,
    },
    notFound: {
        body: 'این صفحه وجود ندارد.',
        back: 'بازگشت به صفحه اصلی',
    },
    share: {
        share: 'اشتراک‌گذاری',
        copied: 'کپی شد',
    },
    rate: {
        question: 'این راهنما چطور است؟',
        good: 'خوب',
        bad: 'بد',
        thanks: 'ممنون از بازخورد شما!',
        viewOnGitHub: 'مشاهده در GitHub',
        again: 'ارسال دوباره',
        placeholder: 'بازخورد خود را بنویسید…',
        submit: 'ارسال',
    },
    footer: {
        bottomText: year =>
            `© ${year} Solar Icons کد تحت مجوز MIT و آیکون‌ها تحت مجوز CC BY 4.0 (480 Design)`,
        labels: {
            Documentation: 'مستندات',
            Community: 'جامعه',
            Resources: 'منابع',
            'Other projects': 'پروژه‌های دیگر',
            'Request an icon': 'درخواست آیکون',
            Contribute: 'مشارکت',
            Issues: 'مشکلات',
            'Figma library': 'کتابخانه Figma',
            'Figma plugin': 'افزونه Figma',
            License: 'مجوز',
            Changelog: 'سابقه تغییرات',
        },
    },
    blog: {
        title: 'وبلاگ',
        description: 'مقاله‌هایی درباره Solar Icons، طراحی رابط کاربری و توسعه.',
        filterArticles: 'فیلتر مقاله‌ها',
        all: 'همه',
        noArticles: 'مقاله‌ای پیدا نشد.',
        viewAll: 'مشاهده همه مقاله‌ها',
        backToBlog: 'بازگشت به وبلاگ',
        moreArticles: 'مقاله‌های بیشتر',
        readDocs: 'مطالعه مستندات',
        keepReading: 'ادامه مطلب',
        readArticle: 'مطالعه مقاله',
        draft: 'پیش‌نویس فقط در محیط توسعه قابل مشاهده است.',
        draftBadge: 'پیش‌نویس',
        latestArticles: 'تازه‌ترین مقاله‌ها',
        tags: {
            'Icon systems': 'سیستم‌های آیکون',
            'Design systems': 'سیستم‌های طراحی',
            Licensing: 'صدور مجوز',
        },
    },
}

export default copy
