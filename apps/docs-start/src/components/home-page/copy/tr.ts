import { catalogStats } from '~generated/utils'

import type { HomeCopy } from './types'

const copy: HomeCopy = {
    hero: {
        title: {
            part1: 'Solar Icons,',
            part2: 'modern frameworkler için',
        },
        content: `${catalogStats.formattedIconCount} benzersiz ikon, altı stilde, modern web ve mobil frameworkler için paketlendi.`,
        exploreIcons: 'İkonları Keşfet',
        getStarted: 'Başlayın',
    },
    features: {
        heading: {
            lead: 'Herkes için',
            accent: 'tasarlandı',
        },
        intro: 'Altı görsel stil, frontend frameworkleri için native paketler, otomatik tamamlama için tip tanımları ve AI’a hazır dokümantasyon içeren eksiksiz bir ikon seti.',
        cards: {
            explorer: {
                title: 'Keşfet ve ara',
                description:
                    '1.200’den fazla ikonu kategoriye göre filtreleyin, anahtar sözcüklerle arayın, boyutu ve ağırlıkları ayarlayın ve React, Svelte, Vue gibi frameworkler için kod parçacıklarını kopyalayın.',
                action: 'Ara',
            },
            packages: {
                title: 'Native framework paketleri',
                description:
                    'Her framework için tek paket; native olarak geliştirildi. Sarıcı katman yok.',
                action: 'Paketler',
            },
            styles: {
                title: 'Altı görsel stil',
                description:
                    'Her ikon, hafif çizgilerden dolu şekillere kadar altı stilde sunulur.',
            },
            aiDocs: {
                title: 'AI’a hazır dokümantasyon',
                description:
                    'AI ajanları için llms.txt ve llms-full.txt bağlam dosyalarını içerir. Dokümantasyonu Claude, ChatGPT veya Cursor’a yüklemek için herhangi bir sayfayı Markdown olarak kopyalayın.',
                action: 'Dokümantasyon',
            },
            dx: {
                title: 'Tip güvenli otomatik tamamlama',
                description:
                    'VS Code veya Cursor’da ikon ağırlıkları ve parametreleri için otomatik tamamlama önerileri alın. Satır içi JSDoc tip tanımları ve söz dizimi vurgulu önizlemeler sunar.',
            },
            figmaLibrary: {
                title: 'Figma kitaplığı',
                description: 'Her ikon, altı stilin tamamında, düzenlenebilir bileşenler olarak.',
                action: 'Kitaplığı aç',
            },
            figmaPlugin: {
                title: 'Figma eklentisi',
                description: 'Figma’dan ayrılmadan kataloğda arama yapın ve ikonları ekleyin.',
                action: 'Eklentiyi al',
            },
            framerPlugin: {
                title: 'Framer eklentisi',
                description: 'Framer’dan ayrılmadan kataloğda arama yapın ve ikonları ekleyin.',
                action: 'Eklentiyi al',
            },
            webflowPlugin: {
                title: 'Webflow uygulaması',
                comingSoon: 'Yakında',
                unavailable: 'Henüz kullanılamıyor',
            },
        },
        explorerPreview: {
            lightAlt: 'Solar Icons Explorer açık modda',
            darkAlt: 'Solar Icons Explorer koyu modda',
        },
        stylesCarousel: 'Her ikonun altı stili, art arda. Gezinmek için ok tuşlarını kullanın.',
        figmaLibraryPreview: 'Solar ikonlarıyla dolu bir Figma dosyası',
        figmaLibraryFile: '/ Kitaplık',
        pluginPreview: 'Solar Icons eklentisi: bir sözcük yazdığınızda eşleşen ikonlar görünür',
        pluginSearch: 'İkon ara',
        docsPreview: {
            copyMarkdown: 'Markdown’ı kopyala',
            open: 'Aç',
            openInGithub: 'GitHub’ta aç',
            viewAsMarkdown: 'Markdown olarak görüntüle',
            openInScira: 'Scira AI’da aç',
            openInChatgpt: 'ChatGPT’de aç',
            openInClaude: 'Claude’da aç',
            openInCursor: 'Cursor’da aç',
        },
    },
    packages: {
        heading: {
            lead: 'Solar Icons’u',
            accent: 'entegre edin.',
        },
        intro: 'Framework paketi, bağımsız asset veya iş akışı aracı seçin.',
        documentation: 'Dokümantasyon',
        github: 'GitHub deposu',
        npm: 'NPM paketi',
        versions: title => `${title} paket sürümleri`,
        links: title => `${title} bağlantıları`,
        registryTooltip: label => label,
        status: {
            released: 'yayımlandı',
            'in-progress': 'devam ediyor',
            'coming-soon': 'yakında geliyor',
            'not-started': 'başlanmadı',
            abandoned: 'bırakıldı',
            deprecated: 'kullanımdan kaldırıldı',
            maintenance: 'bakımda',
            new: 'yeni',
        },
    },
    community: {
        heading: {
            lead: 'Geliştiriciler için tasarlandı.',
            accent: 'Özenle sürdürülüyor.',
        },
        intro: 'Solar Icons’u projelerinizde kullanmayı kolaylaştırmak için düzenli paketler, iyileştirilmiş arama ve geliştirici dostu araçlar. Faydalı bulursanız bir GitHub yıldızı projenin büyümesine yardımcı olur.',
        stats: {
            downloads: 'Haftalık npm indirmeleri',
            icons: 'Toplam ikon',
            packages: 'Toplam paket',
        },
        missingIcon: 'Eksik bir ikon mu var?',
        requestIt: 'İkon isteyin',
    },
    aiTools: {
        heading: {
            lead: 'Ajanınıza',
            accent: 'doğru ikonları verin.',
        },
        intro: 'Frameworkünüz için paketi kurun, ardından tam adları ve içe aktarmaları bulmak için MCP, Skill veya CLI’yi kullanın.',
        action: 'AI araçlarını keşfedin',
        cards: {
            mcp: 'Cursor, Claude ve kodlama ajanları için kataloğa doğrudan erişim.',
            skill: 'Framework’e duyarlı içe aktarma kuralları ve doğru ikon eşleştirme.',
            cli: 'Anında terminalde arama ve framework’e özel kod parçacıkları oluşturma.',
        },
    },
    heroRotation: {
        strokeWidth: 'Çizgi kalınlığı',
        primary: 'Birincil',
        duotone: 'Duotone',
        changeCategoryLabel: current => `İkon kategorisini değiştir, şu anda ${current}`,
        changeStyleLabel: current => `İkon stilini değiştir, şu anda ${current}`,
    },
}

export default copy
