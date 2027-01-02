import { catalogStats } from '~generated/utils'

import type { HomeCopy } from './types'

const copy: HomeCopy = {
    hero: {
        title: {
            part1: 'Solar Icons untuk',
            part2: 'Framework Modern',
        },
        content: `${catalogStats.formattedIconCount} ikon unik dalam enam gaya, dikemas untuk framework web dan mobile modern.`,
        exploreIcons: 'Jelajahi ikon',
        getStarted: 'Mulai',
    },
    features: {
        heading: {
            lead: 'Dibuat untuk',
            accent: 'Semua',
        },
        intro: 'Set ikon lengkap dengan enam gaya visual, paket native per framework, tipe dengan pelengkapan otomatis, dan dokumentasi siap AI.',
        cards: {
            explorer: {
                title: 'Jelajahi dan cari',
                description:
                    'Filter 1.200+ ikon berdasarkan kategori, cari berdasarkan kata kunci, sesuaikan ukuran dan bobot, lalu salin cuplikan kode untuk React, Svelte, Vue, dll.',
                action: 'Cari',
            },
            packages: {
                title: 'Paket per framework',
                description:
                    'Satu paket per framework, dibuat secara native. Tanpa lapisan tambahan.',
                action: 'Paket',
            },
            styles: {
                title: 'Enam gaya visual',
                description: 'Setiap ikon dalam enam gaya, dari garis tipis hingga bentuk solid.',
            },
            aiDocs: {
                title: 'Dokumentasi siap AI',
                description:
                    'Mencakup file konteks llms.txt dan llms-full.txt untuk agen AI. Salin halaman mana pun sebagai Markdown untuk dimuat ke Claude, ChatGPT, atau Cursor.',
                action: 'Docs',
            },
            dx: {
                title: 'Pelengkapan otomatis bertipe',
                description:
                    'Saran pelengkapan otomatis untuk bobot ikon di VS Code atau Cursor. Dilengkapi JSDoc inline dan pratinjau kode dengan sorotan sintaksis.',
            },
            figmaLibrary: {
                title: 'Pustaka Figma',
                description: 'Setiap ikon, dalam keenam gaya, sebagai komponen yang dapat diedit.',
                action: 'Buka pustaka',
            },
            figmaPlugin: {
                title: 'Plugin Figma',
                description: 'Cari katalog dan sisipkan ikon tanpa meninggalkan Figma.',
                action: 'Dapatkan plugin',
            },
            framerPlugin: {
                title: 'Plugin Framer',
                description: 'Cari katalog dan sisipkan ikon tanpa meninggalkan Framer.',
                action: 'Dapatkan plugin',
            },
            webflowPlugin: {
                title: 'Aplikasi Webflow',
                comingSoon: 'Segera hadir',
                unavailable: 'Belum tersedia',
            },
        },
        explorerPreview: {
            lightAlt: 'Penjelajah Solar Icons mode terang',
            darkAlt: 'Penjelajah Solar Icons mode gelap',
        },
        stylesCarousel:
            'Setiap ikon dalam enam gayanya, satu per satu. Gunakan tombol panah untuk berpindah.',
        figmaLibraryPreview: 'File Figma penuh ikon Solar',
        figmaLibraryFile: '/ Pustaka',
        pluginPreview: 'Plugin Solar Icons: mengetik kata akan menampilkan ikon yang cocok',
        pluginSearch: 'Cari ikon',
        docsPreview: {
            copyMarkdown: 'Salin Markdown',
            open: 'Buka',
            openInGithub: 'Buka di GitHub',
            viewAsMarkdown: 'Lihat sebagai Markdown',
            openInScira: 'Buka di Scira AI',
            openInChatgpt: 'Buka di ChatGPT',
            openInClaude: 'Buka di Claude',
            openInCursor: 'Buka di Cursor',
        },
    },
    packages: {
        heading: {
            lead: 'Integrasikan',
            accent: 'Solar Icons.',
        },
        intro: 'Pilih paket framework, aset mandiri, atau alat alur kerja.',
        documentation: 'Dokumentasi',
        github: 'Repositori GitHub',
        npm: 'Paket NPM',
        versions: title => `Versi paket ${title}`,
        links: title => `Tautan ${title}`,
        registryTooltip: label => label,
        status: {
            released: 'dirilis',
            'in-progress': 'sedang dikerjakan',
            'coming-soon': 'segera hadir',
            'not-started': 'belum dimulai',
            abandoned: 'ditinggalkan',
            deprecated: 'usang',
            maintenance: 'pemeliharaan',
            new: 'baru',
        },
    },
    community: {
        heading: {
            lead: 'Dibuat untuk pengembang.',
            accent: 'Dirawat dengan saksama.',
        },
        intro: 'Paket yang bersih, pencarian yang lebih baik, dan alat ramah pengembang yang membuat Solar Icons lebih mudah digunakan dalam proyek. Jika bermanfaat, bintang di GitHub membantu proyek ini tumbuh.',
        stats: {
            downloads: 'Unduhan npm mingguan',
            icons: 'Total ikon',
            packages: 'Total paket',
        },
        missingIcon: 'Ikon kurang?',
        requestIt: 'Minta',
    },
    aiTools: {
        heading: {
            lead: 'Beri agen Anda',
            accent: 'ikon yang tepat.',
        },
        intro: 'Instal paket untuk framework Anda, lalu gunakan MCP, Skill, atau CLI untuk menemukan nama dan impor yang tepat.',
        action: 'Jelajahi alat AI',
        cards: {
            mcp: 'Akses katalog langsung untuk Cursor, Claude, dan agen coding.',
            skill: 'Aturan impor sadar framework dan pencocokan ikon yang akurat.',
            cli: 'Pencarian terminal instan dan pembuatan cuplikan kode.',
        },
    },
    heroRotation: {
        strokeWidth: 'Ketebalan garis',
        primary: 'Primer',
        duotone: 'Duotone',
        changeCategoryLabel: current => `Ubah kategori ikon, saat ini ${current}`,
        changeStyleLabel: current => `Ubah gaya ikon, saat ini ${current}`,
    },
}

export default copy
