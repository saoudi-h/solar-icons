import { catalogStats } from '~generated/utils'

import { numberLocales, type Locale } from './i18n'

interface StaticPageSeo {
    title: string
    description: string
}

interface SiteSeo {
    home: StaticPageSeo
    icons: StaticPageSeo
    blog: StaticPageSeo & { titlePrefix: string }
    notFound: StaticPageSeo
    rss: StaticPageSeo
}

const icons = catalogStats.formattedIconCount
const styles = catalogStats.styleCount

/**
 * Titles and descriptions of the pages that are not written in Markdown.
 *
 * A route `head` runs before the render and cannot wait for a lazily imported
 * module, so these sentences stay in a synchronous table. It is short by design:
 * one title and one description per page, never the text of the page itself,
 * which lives in the per-locale copy modules.
 */
export const siteSeo: Record<Locale, SiteSeo> = {
    en: {
        home: {
            title: `Solar Icons: ${icons} SVG Icons in ${styles} Styles for Code & Figma`,
            description: `${icons} open-source SVG icons in ${styles} styles (Bold, Duotone, Broken, Linear, Outline) for React, Vue, Svelte, Flutter, Blade, Rails, Blazor, Figma, CLI, and MCP.`,
        },
        icons: {
            title: `Explore ${icons} SVG Icons in ${styles} Styles`,
            description: `Browse, filter, and copy ${icons} SVG icons across ${styles} styles for React, Vue, Svelte, Flutter, Blade, Rails, Blazor, and Figma.`,
        },
        blog: {
            title: 'Blog',
            titlePrefix: 'Solar Icons blog',
            description:
                'Engineering notes, guides, and releases for Solar Icons across web, mobile, server frameworks, Figma, and AI coding tools.',
        },
        notFound: {
            title: 'Page not found',
            description: 'This page does not exist.',
        },
        rss: {
            title: 'Solar Icons Blog',
            description: 'Stories, guides and product notes from Solar Icons.',
        },
    },
    fr: {
        home: {
            title: 'Solar Icons : des icônes SVG pour vos applications et Figma',
            description: `${catalogStats.iconCount.toLocaleString(numberLocales.fr)} icônes SVG open source en ${styles} styles pour vos applications et vos maquettes Figma.`,
        },
        icons: {
            title: 'Explorer les icônes SVG',
            description: `Parcourez, filtrez et copiez ${catalogStats.iconCount.toLocaleString(numberLocales.fr)} icônes SVG en ${styles} styles pour vos applications et vos maquettes Figma.`,
        },
        blog: {
            title: 'Blog',
            titlePrefix: 'Blog de Solar Icons',
            description:
                'Articles, guides et nouveautés de Solar Icons pour le web, les applications mobiles, les frameworks côté serveur, Figma et les outils de développement assisté par IA.',
        },
        notFound: {
            title: 'Page introuvable',
            description: 'Cette page est introuvable.',
        },
        rss: {
            title: 'Blog de Solar Icons',
            description: 'Articles, guides et nouveautés de Solar Icons.',
        },
    },
    es: {
        home: {
            title: 'Solar Icons: iconos SVG para tus aplicaciones y Figma',
            description: `${catalogStats.iconCount.toLocaleString(numberLocales.es)} iconos SVG de código abierto en ${styles} estilos para tus aplicaciones y tus diseños de Figma.`,
        },
        icons: {
            title: 'Explorar los iconos SVG',
            description: `Navega, filtra y copia ${catalogStats.iconCount.toLocaleString(numberLocales.es)} iconos SVG en ${styles} estilos para tus aplicaciones y Figma.`,
        },
        blog: {
            title: 'Blog',
            titlePrefix: 'Blog de Solar Icons',
            description:
                'Notas de ingeniería, guías y novedades de Solar Icons para web, móvil, frameworks de servidor, Figma y herramientas de codificación con IA.',
        },
        notFound: {
            title: 'Página no encontrada',
            description: 'Esta página no existe.',
        },
        rss: {
            title: 'Blog de Solar Icons',
            description: 'Historias, guías y notas de producto de Solar Icons.',
        },
    },
    'pt-br': {
        home: {
            title: 'Solar Icons: ícones SVG para seus aplicativos e Figma',
            description: `${catalogStats.iconCount.toLocaleString(numberLocales['pt-br'])} ícones SVG de código aberto em ${styles} estilos para seus aplicativos e designs no Figma.`,
        },
        icons: {
            title: 'Explorar os ícones SVG',
            description: `Navegue, filtre e copie ${catalogStats.iconCount.toLocaleString(numberLocales['pt-br'])} ícones SVG em ${styles} estilos para seus aplicativos e Figma.`,
        },
        blog: {
            title: 'Blog',
            titlePrefix: 'Blog do Solar Icons',
            description:
                'Notas de engenharia, guias e novidades do Solar Icons para web, mobile, frameworks de servidor, Figma e ferramentas de codificação com IA.',
        },
        notFound: {
            title: 'Página não encontrada',
            description: 'Esta página não existe.',
        },
        rss: {
            title: 'Blog do Solar Icons',
            description: 'Histórias, guias e notas de produto do Solar Icons.',
        },
    },
    'pt-pt': {
        home: {
            title: 'Solar Icons: ícones SVG para seus aplicativos e Figma',
            description: `${catalogStats.iconCount.toLocaleString(numberLocales['pt-br'])} ícones SVG de código aberto em ${styles} estilos para seus aplicativos e designs no Figma.`,
        },
        icons: {
            title: 'Explorar os ícones SVG',
            description: `Navegue, filtre e copie ${catalogStats.iconCount.toLocaleString(numberLocales['pt-br'])} ícones SVG em ${styles} estilos para seus aplicativos e Figma.`,
        },
        blog: {
            title: 'Blog',
            titlePrefix: 'Blog do Solar Icons',
            description:
                'Notas de engenharia, guias e novidades do Solar Icons para web, mobile, frameworks de servidor, Figma e ferramentas de codificação com IA.',
        },
        notFound: {
            title: 'Página não encontrada',
            description: 'Esta página não existe.',
        },
        rss: {
            title: 'Blog do Solar Icons',
            description: 'Histórias, guias e notas de produto do Solar Icons.',
        },
    },
    it: {
        home: {
            title: 'Solar Icons: icone SVG per le tue app e Figma',
            description: `${catalogStats.iconCount.toLocaleString(numberLocales.it)} icone SVG open source in ${styles} stili per le tue app e i tuoi design Figma.`,
        },
        icons: {
            title: 'Esplora le icone SVG',
            description: `Sfoglia, filtra e copia ${catalogStats.iconCount.toLocaleString(numberLocales.it)} icone SVG in ${styles} stili per le tue app e Figma.`,
        },
        blog: {
            title: 'Blog',
            titlePrefix: 'Blog di Solar Icons',
            description:
                'Note di ingegneria, guide e novità di Solar Icons per web, mobile, framework server, Figma e strumenti di coding con IA.',
        },
        notFound: {
            title: 'Pagina non trovata',
            description: 'Questa pagina non esiste.',
        },
        rss: {
            title: 'Blog di Solar Icons',
            description: 'Storie, guide e note di prodotto di Solar Icons.',
        },
    },
    id: {
        home: {
            title: 'Solar Icons: ikon SVG untuk aplikasi dan Figma Anda',
            description: `${catalogStats.iconCount.toLocaleString(numberLocales.id)} ikon SVG sumber terbuka dalam ${styles} gaya untuk aplikasi dan desain Figma Anda.`,
        },
        icons: {
            title: 'Jelajahi ikon SVG',
            description: `Jelajahi, filter, dan salin ${catalogStats.iconCount.toLocaleString(numberLocales.id)} ikon SVG dalam ${styles} gaya untuk aplikasi dan Figma Anda.`,
        },
        blog: {
            title: 'Blog',
            titlePrefix: 'Blog Solar Icons',
            description:
                'Catatan teknik, panduan, dan rilis Solar Icons untuk web, mobile, framework server, Figma, dan alat coding AI.',
        },
        notFound: {
            title: 'Halaman tidak ditemukan',
            description: 'Halaman ini tidak ada.',
        },
        rss: {
            title: 'Blog Solar Icons',
            description: 'Cerita, panduan, dan catatan produk Solar Icons.',
        },
    },
    de: {
        home: {
            title: 'Solar Icons: SVG-Symbole für Apps und Figma',
            description: `${catalogStats.iconCount.toLocaleString(numberLocales.de)} Open-Source-SVG-Symbole in ${styles} Stilen für Apps und Figma-Designs.`,
        },
        icons: {
            title: 'SVG-Symbole entdecken',
            description: `${catalogStats.iconCount.toLocaleString(numberLocales.de)} SVG-Symbole in ${styles} Stilen durchsuchen, filtern und kopieren – für Apps und Figma.`,
        },
        blog: {
            title: 'Blog',
            titlePrefix: 'Solar-Icons-Blog',
            description:
                'Technische Notizen, Anleitungen und Neuigkeiten zu Solar Icons für Web, Mobile, Server-Frameworks, Figma und KI-Coding-Tools.',
        },
        notFound: {
            title: 'Seite nicht gefunden',
            description: 'Diese Seite existiert nicht.',
        },
        rss: {
            title: 'Solar-Icons-Blog',
            description: 'Geschichten, Anleitungen und Produktnotizen von Solar Icons.',
        },
    },
    nl: {
        home: {
            title: 'Solar Icons: SVG-iconen voor je apps en Figma',
            description: `${catalogStats.iconCount.toLocaleString(numberLocales.nl)} opensource SVG-iconen in ${styles} stijlen voor je apps en Figma-ontwerpen.`,
        },
        icons: {
            title: 'SVG-iconen verkennen',
            description: `Blader, filter en kopieer ${catalogStats.iconCount.toLocaleString(numberLocales.nl)} SVG-iconen in ${styles} stijlen voor je apps en Figma.`,
        },
        blog: {
            title: 'Blog',
            titlePrefix: 'Solar Icons-blog',
            description:
                'Technische notities, gidsen en releases van Solar Icons voor web, mobiel, serverframeworks, Figma en AI-codingtools.',
        },
        notFound: {
            title: 'Pagina niet gevonden',
            description: 'Deze pagina bestaat niet.',
        },
        rss: {
            title: 'Solar Icons-blog',
            description: 'Verhalen, gidsen en productnotities van Solar Icons.',
        },
    },
    pl: {
        home: {
            title: 'Solar Icons: ikony SVG dla aplikacji i Figmy',
            description: `${catalogStats.iconCount.toLocaleString(numberLocales.pl)} otwartych ikon SVG w ${styles} stylach dla aplikacji i projektów Figmy.`,
        },
        icons: {
            title: 'Przeglądaj ikony SVG',
            description: `Przeglądaj, filtruj i kopiuj ${catalogStats.iconCount.toLocaleString(numberLocales.pl)} ikon SVG w ${styles} stylach dla aplikacji i Figmy.`,
        },
        blog: {
            title: 'Blog',
            titlePrefix: 'Blog Solar Icons',
            description:
                'Notatki techniczne, przewodniki i nowości Solar Icons dla weba, mobile, frameworków serwerowych, Figmy i narzędzi AI.',
        },
        notFound: {
            title: 'Nie znaleziono strony',
            description: 'Ta strona nie istnieje.',
        },
        rss: {
            title: 'Blog Solar Icons',
            description: 'Historie, przewodniki i notatki produktowe Solar Icons.',
        },
    },
    ja: {
        home: {
            title: 'Solar Icons：アプリとFigma向けのSVGアイコン',
            description: `${catalogStats.iconCount.toLocaleString(numberLocales.ja)} 個のオープンソースSVGアイコンを${styles}スタイルで、アプリとFigmaデザイン向けに提供します。`,
        },
        icons: {
            title: 'SVGアイコンを探索',
            description: `${catalogStats.iconCount.toLocaleString(numberLocales.ja)} 個のSVGアイコンを${styles}スタイルで閲覧、絞り込み、コピーできます。アプリとFigma向け。`,
        },
        blog: {
            title: 'ブログ',
            titlePrefix: 'Solar Iconsブログ',
            description:
                'Web、モバイル、サーバーフレームワーク、Figma、AIコーディングツール向けのSolar Iconsの技術ノート、ガイド、新機能情報。',
        },
        notFound: {
            title: 'ページが見つかりません',
            description: 'このページは存在しません。',
        },
        rss: {
            title: 'Solar Iconsブログ',
            description: 'Solar Iconsのストーリー、ガイド、製品ノート。',
        },
    },
    ko: {
        home: {
            title: 'Solar Icons: 앱과 Figma를 위한 SVG 아이콘',
            description: `${catalogStats.iconCount.toLocaleString(numberLocales.ko)}개의 오픈 소스 SVG 아이콘을 ${styles}가지 스타일로 제공하며, 앱과 Figma 디자인에 사용할 수 있습니다.`,
        },
        icons: {
            title: 'SVG 아이콘 탐색',
            description: `${catalogStats.iconCount.toLocaleString(numberLocales.ko)}개의 SVG 아이콘을 ${styles}가지 스타일로 탐색하고 필터링해 복사할 수 있습니다. 앱과 Figma용 아이콘입니다.`,
        },
        blog: {
            title: '블로그',
            titlePrefix: 'Solar Icons 블로그',
            description:
                '웹, 모바일, 서버 프레임워크, Figma, AI 코딩 도구를 위한 Solar Icons의 기술 노트, 가이드, 릴리스 정보입니다.',
        },
        notFound: {
            title: '페이지를 찾을 수 없음',
            description: '이 페이지는 존재하지 않습니다.',
        },
        rss: {
            title: 'Solar Icons 블로그',
            description: 'Solar Icons의 이야기, 가이드, 제품 노트입니다.',
        },
    },
    ru: {
        home: {
            title: 'Solar Icons: SVG-иконки для приложений и Figma',
            description: `${catalogStats.iconCount.toLocaleString(numberLocales.ru)} открытых SVG-иконок в ${styles} стилях (Bold, Duotone, Broken, Linear, Outline) для React, Vue, Svelte, Flutter, Blade, Rails, Blazor, Figma, CLI и MCP.`,
        },
        icons: {
            title: 'Каталог SVG-иконок',
            description: `Просматривайте, фильтруйте и копируйте ${catalogStats.iconCount.toLocaleString(numberLocales.ru)} SVG-иконок в ${styles} стилях для React, Vue, Svelte, Flutter, Blade, Rails, Blazor и Figma.`,
        },
        blog: {
            title: 'Блог',
            titlePrefix: 'Блог Solar Icons',
            description:
                'Инженерные заметки, руководства и новости Solar Icons для веба, мобильных приложений, серверных фреймворков, Figma и ИИ-инструментов для кода.',
        },
        notFound: {
            title: 'Страница не найдена',
            description: 'Эта страница не существует.',
        },
        rss: {
            title: 'Блог Solar Icons',
            description: 'Истории, руководства и заметки о продукте от Solar Icons.',
        },
    },
    hi: {
        home: {
            title: 'Solar Icons: आपके ऐप और Figma के लिए SVG आइकन',
            description: `${catalogStats.iconCount.toLocaleString(numberLocales.hi)} ओपन-सोर्स SVG आइकन ${styles} स्टाइल में (Bold, Duotone, Broken, Linear, Outline) — React, Vue, Svelte, Flutter, Blade, Rails, Blazor, Figma, CLI और MCP के लिए।`,
        },
        icons: {
            title: 'SVG आइकन कैटलॉग',
            description: `${catalogStats.iconCount.toLocaleString(numberLocales.hi)} SVG आइकन ${styles} स्टाइल में देखें, फ़िल्टर करें और कॉपी करें — React, Vue, Svelte, Flutter, Blade, Rails, Blazor और Figma के लिए।`,
        },
        blog: {
            title: 'ब्लॉग',
            titlePrefix: 'Solar Icons ब्लॉग',
            description:
                'वेब, मोबाइल ऐप, सर्वर फ्रेमवर्क, Figma और AI कोडिंग टूल के लिए Solar Icons के इंजीनियरिंग नोट्स, गाइड और रिलीज़।',
        },
        notFound: {
            title: 'पेज नहीं मिला',
            description: 'यह पेज मौजूद नहीं है।',
        },
        rss: {
            title: 'Solar Icons ब्लॉग',
            description: 'Solar Icons की कहानियाँ, गाइड और प्रोडक्ट नोट्स।',
        },
    },
    tr: {
        home: {
            title: 'Solar Icons: Uygulamalarınız ve Figma için SVG ikonları',
            description: `${catalogStats.iconCount.toLocaleString(numberLocales.tr)} açık kaynak SVG ikonu, ${styles} stilde (Bold, Duotone, Broken, Linear, Outline) — React, Vue, Svelte, Flutter, Blade, Rails, Blazor, Figma, CLI ve MCP için.`,
        },
        icons: {
            title: 'SVG ikon kataloğu',
            description: `${catalogStats.iconCount.toLocaleString(numberLocales.tr)} SVG ikonunu ${styles} stilde inceleyin, filtreleyin ve kopyalayın — React, Vue, Svelte, Flutter, Blade, Rails, Blazor ve Figma için.`,
        },
        blog: {
            title: 'Blog',
            titlePrefix: 'Solar Icons blogu',
            description:
                'Web, mobil uygulamalar, sunucu frameworkleri, Figma ve AI kodlama araçları için Solar Icons mühendislik notları, kılavuzları ve sürümleri.',
        },
        notFound: {
            title: 'Sayfa bulunamadı',
            description: 'Bu sayfa mevcut değil.',
        },
        rss: {
            title: 'Solar Icons blogu',
            description: 'Solar Icons’tan öyküler, kılavuzlar ve ürün notları.',
        },
    },
    vi: {
        home: {
            title: 'Solar Icons: biểu tượng SVG cho ứng dụng và Figma của bạn',
            description: `${catalogStats.iconCount.toLocaleString(numberLocales.vi)} biểu tượng SVG mã nguồn mở trong ${styles} phong cách (Bold, Duotone, Broken, Linear, Outline) — cho React, Vue, Svelte, Flutter, Blade, Rails, Blazor, Figma, CLI và MCP.`,
        },
        icons: {
            title: 'Danh mục biểu tượng SVG',
            description: `Duyệt, lọc và sao chép ${catalogStats.iconCount.toLocaleString(numberLocales.vi)} biểu tượng SVG trong ${styles} phong cách — cho React, Vue, Svelte, Flutter, Blade, Rails, Blazor và Figma.`,
        },
        blog: {
            title: 'Blog',
            titlePrefix: 'Blog Solar Icons',
            description:
                'Ghi chú kỹ thuật, hướng dẫn và bản phát hành Solar Icons cho web, ứng dụng di động, framework máy chủ, Figma và công cụ lập trình AI.',
        },
        notFound: {
            title: 'Không tìm thấy trang',
            description: 'Trang này không tồn tại.',
        },
        rss: {
            title: 'Blog Solar Icons',
            description: 'Câu chuyện, hướng dẫn và ghi chú sản phẩm từ Solar Icons.',
        },
    },
    th: {
        home: {
            title: 'Solar Icons: ไอคอน SVG สำหรับแอปและ Figma ของคุณ',
            description: `${catalogStats.iconCount.toLocaleString(numberLocales.th)} ไอคอน SVG โอเพนซอร์สใน ${styles} สไตล์ (Bold, Duotone, Broken, Linear, Outline) สำหรับ React, Vue, Svelte, Flutter, Blade, Rails, Blazor, Figma, CLI และ MCP`,
        },
        icons: {
            title: 'แคตตาล็อกไอคอน SVG',
            description: `เรียกดู กรอง และคัดลอกไอคอน SVG ${catalogStats.iconCount.toLocaleString(numberLocales.th)} รายการใน ${styles} สไตล์ สำหรับ React, Vue, Svelte, Flutter, Blade, Rails, Blazor และ Figma`,
        },
        blog: {
            title: 'บล็อก',
            titlePrefix: 'บล็อก Solar Icons',
            description:
                'บันทึกทางเทคนิค คู่มือ และข่าวการเผยแพร่ Solar Icons สำหรับเว็บ แอปมือถือ เฟรมเวิร์กฝั่งเซิร์ฟเวอร์ Figma และเครื่องมือเขียนโค้ดด้วย AI',
        },
        notFound: {
            title: 'ไม่พบหน้า',
            description: 'หน้านี้ไม่มีอยู่',
        },
        rss: {
            title: 'บล็อก Solar Icons',
            description: 'เรื่องราว คู่มือ และบันทึกผลิตภัณฑ์จาก Solar Icons',
        },
    },
    fa: {
        home: {
            title: 'Solar Icons: آیکون‌های SVG برای برنامه‌ها و Figma شما',
            description: `${catalogStats.iconCount.toLocaleString(numberLocales.fa)} آیکون SVG متن‌باز در ${styles} استایل (Bold, Duotone, Broken, Linear, Outline) برای React، Vue، Svelte، Flutter، Blade، Rails، Blazor، Figma، CLI و MCP`,
        },
        icons: {
            title: 'کاتالوگ آیکون‌های SVG',
            description: `${catalogStats.iconCount.toLocaleString(numberLocales.fa)} آیکون SVG را در ${styles} استایل مرور، فیلتر و کپی کنید — برای React، Vue، Svelte، Flutter، Blade، Rails، Blazor و Figma.`,
        },
        blog: {
            title: 'وبلاگ',
            titlePrefix: 'وبلاگ Solar Icons',
            description:
                'یادداشت‌های فنی، راهنماها و اخبار انتشار Solar Icons برای وب، اپلیکیشن‌های موبایل، فریم‌ورک‌های سمت سرور، Figma و ابزارهای کدنویسی هوش مصنوعی.',
        },
        notFound: {
            title: 'صفحه پیدا نشد',
            description: 'این صفحه وجود ندارد.',
        },
        rss: {
            title: 'وبلاگ Solar Icons',
            description: 'داستان‌ها، راهنماها و یادداشت‌های محصول از Solar Icons.',
        },
    },
    ur: {
        home: {
            title: 'Solar Icons: آپ کی ایپس اور Figma کے لیے SVG آئیکونز',
            description: `${catalogStats.iconCount.toLocaleString(numberLocales.ur)} اوپن سورس SVG آئیکونز ${styles} اسٹائلز میں (Bold, Duotone, Broken, Linear, Outline) — React، Vue، Svelte، Flutter، Blade، Rails، Blazor، Figma، CLI اور MCP کے لیے`,
        },
        icons: {
            title: 'SVG آئیکونز کیٹلاگ',
            description: `${catalogStats.iconCount.toLocaleString(numberLocales.ur)} SVG آئیکونز ${styles} اسٹائلز میں دیکھیں، فلٹر کریں اور کاپی کریں — React، Vue، Svelte، Flutter، Blade، Rails، Blazor اور Figma کے لیے۔`,
        },
        blog: {
            title: 'بلاگ',
            titlePrefix: 'Solar Icons بلاگ',
            description:
                'ویب، موبائل ایپس، سرور فریم ورکس، Figma اور AI کوڈنگ ٹولز کے لیے Solar Icons کے انجینئرنگ نوٹس، گائیڈز اور ریلیزز۔',
        },
        notFound: {
            title: 'صفحہ نہیں ملا',
            description: 'یہ صفحہ موجود نہیں ہے۔',
        },
        rss: {
            title: 'Solar Icons بلاگ',
            description: 'Solar Icons کی کہانیاں، گائیڈز اور پراڈکٹ نوٹس۔',
        },
    },
    zh: {
        home: {
            title: 'Solar Icons：为应用与 Figma 而备的 SVG 图标',
            description: `${catalogStats.iconCount.toLocaleString(numberLocales.zh)} 款开源 SVG 图标，提供 ${styles} 种风格，适用于您的应用与 Figma 设计。`,
        },
        icons: {
            title: '浏览 SVG 图标',
            description: `浏览、筛选并复制 ${catalogStats.iconCount.toLocaleString(numberLocales.zh)} 款 ${styles} 种风格的 SVG 图标，适用于您的应用与 Figma。`,
        },
        blog: {
            title: '博客',
            titlePrefix: 'Solar Icons 博客',
            description:
                '面向 Web、移动端、服务端框架、Figma 与 AI 编程工具的 Solar Icons 工程笔记、指南与更新。',
        },
        notFound: {
            title: '页面未找到',
            description: '该页面不存在。',
        },
        rss: {
            title: 'Solar Icons 博客',
            description: 'Solar Icons 的故事、指南与产品动态。',
        },
    },
    'zh-tw': {
        home: {
            title: 'Solar Icons：適用於應用程式和 Figma 的 SVG 圖示',
            description: `${catalogStats.iconCount.toLocaleString(numberLocales['zh-tw'])} 款開放原始碼的 SVG 圖示，提供 ${styles} 種風格，適用於應用程式和 Figma 設計。`,
        },
        icons: {
            title: '瀏覽 SVG 圖示',
            description: `瀏覽、篩選並複製 ${catalogStats.iconCount.toLocaleString(numberLocales['zh-tw'])} 款 SVG 圖示，提供 ${styles} 種風格，適用於應用程式和 Figma。`,
        },
        blog: {
            title: '部落格',
            titlePrefix: 'Solar Icons 部落格',
            description:
                '探索 Solar Icons 的開發筆記、指南與最新消息，涵蓋網頁、行動裝置、伺服器端框架、Figma 和 AI 程式設計工具。',
        },
        notFound: {
            title: '找不到頁面',
            description: '此頁面不存在。',
        },
        rss: {
            title: 'Solar Icons 部落格',
            description: 'Solar Icons 的故事、指南與產品動態。',
        },
    },
    ar: {
        home: {
            title: 'Solar Icons: أيقونات SVG للتطبيقات وFigma',
            description: `${catalogStats.iconCount.toLocaleString(numberLocales.ar)} أيقونة SVG مفتوحة المصدر في ${styles} أنماطًا، لتطبيقاتكم وتصاميم Figma.`,
        },
        icons: {
            title: 'استكشف أيقونات SVG',
            description: `تصفح ورشّح وانسخ ${catalogStats.iconCount.toLocaleString(numberLocales.ar)} أيقونة SVG في ${styles} أنماطًا، لتطبيقاتكم وFigma.`,
        },
        blog: {
            title: 'المدونة',
            titlePrefix: 'مدونة Solar Icons',
            description:
                'ملاحظات تقنية وأدلة وأخبار عن Solar Icons لأطر الويب والجوال والخادم وFigma وأدوات البرمجة بالذكاء الاصطناعي.',
        },
        notFound: {
            title: 'الصفحة غير موجودة',
            description: 'هذه الصفحة غير موجودة.',
        },
        rss: {
            title: 'مدونة Solar Icons',
            description: 'قصص Solar Icons وأدلتها وملاحظات المنتج.',
        },
    },
}
