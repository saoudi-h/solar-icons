import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

import { languages, type Locale } from '../src/lib/i18n'

const PACKAGES = [
    { id: 'blazor', label: 'Blazor', pkg: 'SolarIcons.Blazor' },
    { id: 'react', label: 'React', pkg: '@solar-icons/react' },
    { id: 'vue', label: 'Vue', pkg: '@solar-icons/vue' },
    { id: 'svelte', label: 'Svelte', pkg: '@solar-icons/svelte' },
    { id: 'solid', label: 'Solid', pkg: '@solar-icons/solid' },
    { id: 'solid-v2', label: 'Solid 2', pkg: '@solar-icons/solid-v2' },
    { id: 'angular', label: 'Angular', pkg: '@solar-icons/angular' },
    { id: 'react-native', label: 'React Native', pkg: '@solar-icons/react-native' },
    { id: 'js', label: 'JavaScript', pkg: '@solar-icons/js' },
    { id: 'static', label: 'Static', pkg: '@solar-icons/static' },
    { id: 'nuxt', label: 'Nuxt', pkg: '@solar-icons/nuxt' },
    { id: 'codemod', label: 'Codemod', pkg: '@solar-icons/codemod' },
]

interface ParsedEntry {
    version: string
    sections: { type: string; items: string[] }[]
}

function parseSectionType(raw: string): string {
    const lower = raw.toLowerCase()
    if (lower.includes('major')) return 'major'
    if (lower.includes('minor')) return 'minor'
    if (lower.includes('patch')) return 'patch'
    return 'other'
}

function parseChangelog(content: string): ParsedEntry[] {
    const blocks = content.split(/^(?=## )/m).filter(b => b.trim())

    return blocks
        .map(block => {
            const lines = block.split('\n')
            const versionLine = lines[0]?.trim()
            if (!versionLine?.match(/^## .+$/)) return null

            const version = versionLine.slice(3).trim()
            if (/-(?:alpha|beta|rc|next)\./i.test(version)) return null

            const body = lines.slice(1).join('\n')
            const subSections = body.split(/^(?=### )/m).filter(s => s.trim())

            const sections = subSections.map(sub => {
                const subLines = sub.split('\n')
                const typeLine = (subLines[0] ?? '').replace(/^###\s*/, '').trim()
                const type = parseSectionType(typeLine)
                const items = subLines
                    .slice(1)
                    .filter(l => l.startsWith('- '))
                    .map(l =>
                        l
                            .replace(/- \[#\d+\]\([^)]+\)\s*/g, '')
                            .replace(/\[`[a-f0-9]+`\]\([^)]+\)\s*/g, '')
                            .replace(/Thanks\s+\[@[^\]]+\]\([^)]+\)!\s*-?\s*/g, '')
                            // The source line already starts with a bullet.
                            .replace(/^-\s+/, '')
                            .trim()
                    )
                    .filter(Boolean)

                return { type, items }
            })

            return { version, sections }
        })
        .filter((e): e is ParsedEntry => e !== null)
}

function readPackageChangelog(id: string): string {
    try {
        const path = join(import.meta.dirname, '..', '..', '..', 'packages', id, 'CHANGELOG.md')
        return readFileSync(path, 'utf-8')
    } catch {
        return ''
    }
}

const REPO_URL = 'https://github.com/saoudi-h/solar-icons'

/**
 * The words this page owns, per locale.
 *
 * The release entries themselves are read from the packages' CHANGELOG files and
 * stay in English: they change with every publication, and asking for a
 * translation at that moment would put a translation step inside the release
 * process. The page around them is translated, so a French reader still gets a
 * French title, French headings and French labels.
 */
const TEXT: Record<
    Locale,
    {
        title: string
        description: string
        onGitHub: string
        releaseOnGitHub: string
        empty: string
        typeLabel: Record<string, string>
    }
> = {
    en: {
        title: 'Changelog',
        description: 'Full release history for all Solar Icons packages.',
        onGitHub: 'on GitHub →',
        releaseOnGitHub: 'Release on GitHub →',
        empty: 'No changelog available.',
        typeLabel: { major: 'Breaking', minor: 'Feature', patch: 'Fix', other: 'Other' },
    },
    fr: {
        title: 'Notes de version',
        description: 'Historique complet des versions de tous les paquets Solar Icons.',
        onGitHub: 'sur GitHub →',
        releaseOnGitHub: 'Version sur GitHub →',
        empty: 'Aucun journal disponible.',
        typeLabel: { major: 'Rupture', minor: 'Nouveauté', patch: 'Correctif', other: 'Autre' },
    },
    es: {
        title: 'Notas de versión',
        description: 'Historial completo de versiones de todos los paquetes de Solar Icons.',
        onGitHub: 'en GitHub →',
        releaseOnGitHub: 'Versión en GitHub →',
        empty: 'Sin registro disponible.',
        typeLabel: { major: 'Ruptura', minor: 'Novedad', patch: 'Corrección', other: 'Otro' },
    },
    'pt-br': {
        title: 'Notas de versão',
        description: 'Histórico completo de versões de todos os pacotes Solar Icons.',
        onGitHub: 'no GitHub →',
        releaseOnGitHub: 'Versão no GitHub →',
        empty: 'Nenhum registro disponível.',
        typeLabel: { major: 'Ruptura', minor: 'Novidade', patch: 'Correção', other: 'Outro' },
    },
    'pt-pt': {
        title: 'Notas de versão',
        description: 'Histórico completo de versões de todos os pacotes Solar Icons.',
        onGitHub: 'no GitHub →',
        releaseOnGitHub: 'Versão no GitHub →',
        empty: 'Nenhum registro disponível.',
        typeLabel: { major: 'Ruptura', minor: 'Novidade', patch: 'Correção', other: 'Outro' },
    },
    it: {
        title: 'Note di versione',
        description: 'Cronologia completa delle versioni di tutti i pacchetti Solar Icons.',
        onGitHub: 'su GitHub →',
        releaseOnGitHub: 'Versione su GitHub →',
        empty: 'Nessun registro disponibile.',
        typeLabel: { major: 'Rottura', minor: 'Novità', patch: 'Correzione', other: 'Altro' },
    },
    id: {
        title: 'Catatan rilis',
        description: 'Riwayat rilis lengkap untuk semua paket Solar Icons.',
        onGitHub: 'di GitHub →',
        releaseOnGitHub: 'Rilis di GitHub →',
        empty: 'Tidak ada catatan tersedia.',
        typeLabel: { major: 'Perubahan besar', minor: 'Fitur', patch: 'Perbaikan', other: 'Lainnya' },
    },
    de: {
        title: 'Versionshinweise',
        description: 'Vollständige Versionshistorie aller Solar-Icons-Pakete.',
        onGitHub: 'auf GitHub →',
        releaseOnGitHub: 'Version auf GitHub →',
        empty: 'Kein Änderungsprotokoll verfügbar.',
        typeLabel: { major: 'Breaking', minor: 'Feature', patch: 'Fix', other: 'Sonstiges' },
    },
    nl: {
        title: 'Releasenotes',
        description: 'Volledige releasegeschiedenis van alle Solar Icons-pakketten.',
        onGitHub: 'op GitHub →',
        releaseOnGitHub: 'Versie op GitHub →',
        empty: 'Geen changelog beschikbaar.',
        typeLabel: { major: 'Breaking', minor: 'Functie', patch: 'Fix', other: 'Overige' },
    },
    pl: {
        title: 'Informacje o wersjach',
        description: 'Pełna historia wydań wszystkich pakietów Solar Icons.',
        onGitHub: 'na GitHub →',
        releaseOnGitHub: 'Wersja na GitHub →',
        empty: 'Brak dziennika zmian.',
        typeLabel: { major: 'Złamana', minor: 'Nowa funkcja', patch: 'Poprawka', other: 'Inne' },
    },
    ja: {
        title: 'リリースノート',
        description: 'すべてのSolar Iconsパッケージの完全なリリース履歴。',
        onGitHub: '（GitHub）→',
        releaseOnGitHub: 'GitHubでバージョンを表示 →',
        empty: '変更履歴は利用できません。',
        typeLabel: { major: '破壊的変更', minor: '機能追加', patch: '修正', other: 'その他' },
    },
    zh: {
        title: '发布记录',
        description: '所有 Solar Icons 包的完整发布历史。',
        onGitHub: '（GitHub）→',
        releaseOnGitHub: '在 GitHub 查看版本 →',
        empty: '暂无更新记录。',
        typeLabel: { major: '破坏性变更', minor: '新功能', patch: '修复', other: '其他' },
    },
    'zh-tw': {
        title: '版本紀錄',
        description: '所有 Solar Icons 套件的完整發行紀錄。',
        onGitHub: '（GitHub）→',
        releaseOnGitHub: '在 GitHub 檢視版本 →',
        empty: '目前沒有更新紀錄。',
        typeLabel: { major: '破壞性變更', minor: '新功能', patch: '修正', other: '其他' },
    },
    hi: {
        title: 'रिलीज़ नोट्स',
        description: 'सभी Solar Icons पैकेजों का पूरा रिलीज़ इतिहास।',
        onGitHub: '(GitHub) →',
        releaseOnGitHub: 'GitHub पर रिलीज़ →',
        empty: 'बदलाव लॉग उपलब्ध नहीं है।',
        typeLabel: { major: 'ब्रेकिंग बदलाव', minor: 'नई सुविधा', patch: 'सुधार', other: 'अन्य' },
    },
    tr: {
        title: 'Sürüm Notları',
        description: 'Tüm Solar Icons paketlerinin tam sürüm geçmişi.',
        onGitHub: '(GitHub) →',
        releaseOnGitHub: "GitHub'da sürüm →",
        empty: 'Değişiklik günlüğü kullanılamıyor.',
        typeLabel: { major: 'Kırıcı değişiklik', minor: 'Yeni özellik', patch: 'Düzeltme', other: 'Diğer' },
    },
    vi: {
        title: 'Ghi chú phát hành',
        description: 'Toàn bộ lịch sử phát hành của mọi gói Solar Icons.',
        onGitHub: '(GitHub) →',
        releaseOnGitHub: 'Phát hành trên GitHub →',
        empty: 'Nhật ký thay đổi không khả dụng.',
        typeLabel: { major: 'Thay đổi phá vỡ', minor: 'Tính năng mới', patch: 'Bản sửa lỗi', other: 'Khác' },
    },
    th: {
        title: 'บันทึกประจำรุ่น',
        description: 'ประวัติรุ่นทั้งหมดของทุกแพ็กเกจ Solar Icons',
        onGitHub: '(GitHub) →',
        releaseOnGitHub: 'รุ่นบน GitHub →',
        empty: 'ไม่มีบันทึกการเปลี่ยนแปลง',
        typeLabel: { major: 'การเปลี่ยนแปลงที่ทำให้ใช้ไม่ได้', minor: 'คุณสมบัติใหม่', patch: 'การแก้ไข', other: 'อื่น ๆ' },
    },
    fa: {
        title: 'یادداشت‌های انتشار',
        description: 'تاریخچه کامل انتشار همه بسته‌های Solar Icons.',
        onGitHub: '(GitHub) →',
        releaseOnGitHub: 'انتشار در GitHub →',
        empty: 'گزارش تغییرات در دسترس نیست.',
        typeLabel: { major: 'تغییرات ناسازگار', minor: 'قابلیت جدید', patch: 'اصلاحیه', other: 'سایر' },
    },
    ur: {
        title: 'ریلیز نوٹس',
        description: 'تمام Solar Icons پیکجز کی مکمل ریلیز تاریخ۔',
        onGitHub: '(GitHub) →',
        releaseOnGitHub: 'GitHub پر ریلیز →',
        empty: 'چینج لاگ دستیاب نہیں ہے۔',
        typeLabel: { major: 'بڑی تبدیلی', minor: 'نئی خصوصیت', patch: 'درست سازی', other: 'دیگر' },
    },
    ru: {
        title: 'Заметки о релизах',
        description: 'Полная история релизов всех пакетов Solar Icons.',
        onGitHub: '(GitHub) →',
        releaseOnGitHub: 'Релиз на GitHub →',
        empty: 'Журнал изменений недоступен.',
        typeLabel: { major: 'Критическое изменение', minor: 'Новая функция', patch: 'Исправление', other: 'Прочее' },
    },
    ko: {
        title: '릴리스 노트',
        description: '모든 Solar Icons 패키지의 전체 릴리스 기록입니다.',
        onGitHub: '(GitHub) →',
        releaseOnGitHub: 'GitHub에서 릴리스 보기 →',
        empty: '변경 기록이 없습니다.',
        typeLabel: { major: '호환성 파괴', minor: '새 기능', patch: '수정', other: '기타' },
    },
    ar: {
        title: 'ملاحظات الإصدار',
        description: 'السجل الكامل لإصدارات جميع حزم Solar Icons.',
        onGitHub: '(GitHub) ←',
        releaseOnGitHub: 'عرض الإصدار على GitHub ←',
        empty: 'لا يوجد سجل تغييرات بعد.',
        typeLabel: { major: 'كسر التوافق', minor: 'ميزة جديدة', patch: 'إصلاح', other: 'أخرى' },
    },
}

function render(locale: Locale): string {
    const text = TEXT[locale]
    const lines: string[] = [
        '---',
        `title: ${text.title}`,
        `description: ${text.description}`,
        'icon: solar:clipboard-list-bold-duotone',
        '---',
        '',
    ]

    for (const pkg of PACKAGES) {
        const raw = readPackageChangelog(pkg.id)
        const entries = parseChangelog(raw)
        const changelogUrl = `${REPO_URL}/blob/main/packages/${pkg.id}/CHANGELOG.md`

        lines.push(`## ${pkg.label}`)
        lines.push('')
        lines.push(
            `<a href="${changelogUrl}" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-foreground transition-colors">${pkg.pkg} ${text.onGitHub}</a>`
        )
        lines.push('')

        if (entries.length === 0) {
            lines.push(`*${text.empty}*`)
            lines.push('')
            continue
        }

        for (const entry of entries) {
            const releaseUrl = `${REPO_URL}/releases/tag/%40solar-icons%2F${pkg.id}%40${entry.version}`
            lines.push(`### v${entry.version}`)
            lines.push('')
            lines.push(
                `<a href="${releaseUrl}" target="_blank" rel="noopener noreferrer" className="text-xs text-muted-foreground hover:text-foreground transition-colors">${text.releaseOnGitHub}</a>`
            )
            lines.push('')

            for (const section of entry.sections) {
                const label = text.typeLabel[section.type] ?? text.typeLabel.other
                for (const item of section.items) {
                    lines.push(`- **${label}:** ${item}`)
                }
            }

            lines.push('')
        }
    }

    return lines.join('\n')
}

for (const locale of languages) {
    const dir = join(import.meta.dirname, '..', 'content', 'docs', locale, 'v2', 'community')
    mkdirSync(dir, { recursive: true })
    writeFileSync(join(dir, 'changelog.mdx'), render(locale))
}

console.log(`Generated changelog.mdx for ${languages.join(', ')} with ${PACKAGES.length} packages`)
