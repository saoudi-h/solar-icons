import type { SiteCopy } from './types'

const copy: SiteCopy = {
    nav: {
        documentation: 'Dokumentasi',
        exploreIcons: 'Jelajahi ikon',
        blog: 'Blog',
    },
    header: {
        navigationMenu: 'Menu navigasi',
        primaryNavigation: 'Navigasi utama',
        home: 'Beranda Solar Icons',
        openNavigation: 'Buka navigasi',
        closeNavigation: 'Tutup navigasi',
        toggleTheme: 'Ganti tema',
        search: 'Cari',
    },
    languageMenu: {
        label: 'Ganti bahasa',
    },
    version: {
        body: 'Anda sedang melihat dokumentasi v1. Solar Icons v2 kini stabil dan menghadirkan variabel CSS, duotone bawaan, dan satu paket per framework.',
        cta: 'Jelajahi v2',
    },
    github: {
        label: stars => `Solar Icons di GitHub, ${stars} bintang`,
    },
    notFound: {
        body: 'Halaman ini tidak ada.',
        back: 'Kembali ke beranda',
    },
    share: {
        share: 'Bagikan',
        copied: 'Tautan disalin',
    },
    rate: {
        question: 'Apakah panduan ini membantu?',
        good: 'Bagus',
        bad: 'Kurang',
        thanks: 'Terima kasih atas masukan Anda!',
        viewOnGitHub: 'Lihat di GitHub',
        again: 'Kirim lagi',
        placeholder: 'Tulis masukan Anda…',
        submit: 'Kirim',
    },
    footer: {
        bottomText: year =>
            `© ${year} Solar Icons. Kode berlisensi MIT. Ikon oleh 480 Design (CC BY 4.0).`,
        labels: {
            Documentation: 'Dokumentasi',
            Community: 'Komunitas',
            Resources: 'Sumber daya',
            'Other projects': 'Proyek lain',
            'Request an icon': 'Minta ikon',
            Contribute: 'Berkontribusi',
            Issues: 'Masalah',
            'Figma library': 'Pustaka Figma',
            'Figma plugin': 'Plugin Figma',
            License: 'Lisensi',
            Changelog: 'Catatan rilis',
        },
    },
    blog: {
        title: 'Blog',
        description: 'Artikel tentang Solar Icons, desain antarmuka, dan pengembangan.',
        filterArticles: 'Filter artikel',
        all: 'Semua',
        noArticles: 'Tidak ada artikel ditemukan.',
        viewAll: 'Lihat semua artikel',
        backToBlog: 'Kembali ke blog',
        moreArticles: 'Artikel lainnya',
        readDocs: 'Baca dokumentasi',
        keepReading: 'Lanjutkan membaca',
        readArticle: 'Baca artikel',
        draft: 'Draf terlihat dalam pengembangan.',
        draftBadge: 'Draf',
        latestArticles: 'Artikel terbaru',
        tags: {
            'Icon systems': 'Sistem ikon',
            'Design systems': 'Sistem desain',
            Licensing: 'Lisensi',
        },
    },
}

export default copy
