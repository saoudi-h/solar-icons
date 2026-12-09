import type { SiteCopy } from './types'

const copy: SiteCopy = {
    nav: {
        documentation: 'Dokümantasyon',
        exploreIcons: 'İkonları Keşfet',
        blog: 'Blog',
    },
    header: {
        navigationMenu: 'Gezinme menüsü',
        primaryNavigation: 'Ana gezinme',
        home: 'Solar Icons ana sayfası',
        openNavigation: 'Gezinmeyi aç',
        closeNavigation: 'Gezinmeyi kapat',
        toggleTheme: 'Temayı değiştir',
        search: 'Ara',
    },
    languageMenu: {
        label: 'Dili değiştir',
    },
    version: {
        body: 'v1 dokümantasyonunu görüntülüyorsunuz. Solar Icons v2 artık kararlı sürüm ve CSS değişkenleri, yerleşik Duotone ve her framework için tek paket sunuyor.',
        cta: 'v2’yi Keşfet',
    },
    github: {
        label: stars => `GitHub’ta Solar Icons, ${stars} yıldız`,
    },
    notFound: {
        body: 'Bu sayfa mevcut değil.',
        back: 'Ana sayfaya dön',
    },
    share: {
        share: 'Paylaş',
        copied: 'Kopyalandı',
    },
    rate: {
        question: 'Bu kılavuz nasıl?',
        good: 'İyi',
        bad: 'Kötü',
        thanks: 'Geri bildiriminiz için teşekkürler!',
        viewOnGitHub: 'GitHub’ta görüntüle',
        again: 'Yeniden gönder',
        placeholder: 'Geri bildiriminizi yazın…',
        submit: 'Gönder',
    },
    footer: {
        bottomText: year =>
            `© ${year} Solar Icons. Kod MIT lisansı altındadır, ikonlar CC BY 4.0 (480 Design) lisansı altındadır.`,
        labels: {
            Documentation: 'Dokümantasyon',
            Community: 'Topluluk',
            Resources: 'Kaynaklar',
            'Other projects': 'Diğer projeler',
            'Request an icon': 'İkon iste',
            Contribute: 'Katkıda bulun',
            Issues: 'Sorunlar',
            'Figma library': 'Figma kitaplığı',
            'Figma plugin': 'Figma eklentisi',
            License: 'Lisans',
            Changelog: 'Değişiklik günlüğü',
        },
    },
    blog: {
        title: 'Blog',
        description: 'Solar Icons, arayüz tasarımı ve geliştirme hakkında makaleler.',
        filterArticles: 'Makaleleri filtrele',
        all: 'Tümü',
        noArticles: 'Makale bulunamadı.',
        viewAll: 'Tüm makaleleri görüntüle',
        backToBlog: 'Bloga dön',
        moreArticles: 'Diğer makaleler',
        readDocs: 'Dokümantasyonu oku',
        keepReading: 'Okumaya devam et',
        readArticle: 'Makaleyi oku',
        draft: 'Taslak yalnızca geliştirme aşamasında görünür.',
        draftBadge: 'Taslak',
        latestArticles: 'En son makaleler',
        tags: {
            'Icon systems': 'İkon sistemleri',
            'Design systems': 'Tasarım sistemleri',
            Licensing: 'Lisanslama',
        },
    },
}

export default copy
