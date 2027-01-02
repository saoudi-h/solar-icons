import { catalogStats } from '~generated/utils'

import type { HomeCopy } from './types'

const copy: HomeCopy = {
    hero: {
        title: {
            part1: 'Solar Icons для',
            part2: 'современных фреймворков',
        },
        content: `${catalogStats.formattedIconCount} уникальных иконок в шести стилях — пакеты для современных веб- и мобильных фреймворков.`,
        exploreIcons: 'Иконки',
        getStarted: 'Начать',
    },
    features: {
        heading: {
            lead: 'Создано для',
            accent: 'всех',
        },
        intro: 'Полный набор иконок в шести визуальных стилях, нативные пакеты для фронтенд-фреймворков, типы для автодополнения и документация, готовая для ИИ.',
        cards: {
            explorer: {
                title: 'Поиск и каталог',
                description:
                    'Фильтруйте более 1 200 иконок по категориям, ищите по ключевым словам, настраивайте размер и толщину линий и копируйте сниппеты кода для React, Svelte, Vue и других.',
                action: 'Поиск',
            },
            packages: {
                title: 'Нативные пакеты для фреймворков',
                description:
                    'Один пакет на каждый фреймворк, разработанный нативно. Без слоя-обёртки.',
                action: 'Пакеты',
            },
            styles: {
                title: 'Шесть визуальных стилей',
                description:
                    'Каждая иконка доступна в шести стилях — от тонких линий до сплошных фигур.',
            },
            aiDocs: {
                title: 'Документация, готовая для ИИ',
                description:
                    'Включает контекстные файлы llms.txt и llms-full.txt для ИИ-агентов. Копируйте любую страницу в Markdown, чтобы загрузить документацию в Claude, ChatGPT или Cursor.',
                action: 'Документация',
            },
            dx: {
                title: 'Автодополнение с проверкой типов',
                description:
                    'Получайте подсказки автодополнения для толщины и параметров иконок в VS Code или Cursor. Встроенные типы JSDoc и предпросмотр с подсветкой синтаксиса.',
            },
            figmaLibrary: {
                title: 'Библиотека Figma',
                description: 'Каждая иконка во всех шести стилях в виде редактируемых компонентов.',
                action: 'Открыть библиотеку',
            },
            figmaPlugin: {
                title: 'Плагин Figma',
                description: 'Ищите в каталоге и вставляйте иконки, не покидая Figma.',
                action: 'Получить плагин',
            },
            framerPlugin: {
                title: 'Плагин Framer',
                description: 'Ищите в каталоге и вставляйте иконки, не покидая Framer.',
                action: 'Получить плагин',
            },
            webflowPlugin: {
                title: 'Приложение Webflow',
                comingSoon: 'Скоро',
                unavailable: 'Пока недоступно',
            },
        },
        explorerPreview: {
            lightAlt: 'Проводник Solar Icons в светлой теме',
            darkAlt: 'Проводник Solar Icons в тёмной теме',
        },
        stylesCarousel:
            'Каждая иконка во всех шести стилях, один за другим. Перемещение — стрелками на клавиатуре.',
        figmaLibraryPreview: 'Файл Figma, заполненный иконками Solar',
        figmaLibraryFile: '/ Библиотека',
        pluginPreview: 'Плагин Solar Icons: ввод слова показывает подходящие иконки',
        pluginSearch: 'Поиск иконок',
        docsPreview: {
            copyMarkdown: 'Копировать Markdown',
            open: 'Открыть',
            openInGithub: 'Открыть на GitHub',
            viewAsMarkdown: 'Смотреть как Markdown',
            openInScira: 'Открыть в Scira AI',
            openInChatgpt: 'Открыть в ChatGPT',
            openInClaude: 'Открыть в Claude',
            openInCursor: 'Открыть в Cursor',
        },
    },
    packages: {
        heading: {
            lead: 'Подключите',
            accent: 'Solar Icons.',
        },
        intro: 'Выберите пакет для фреймворка, автономный ассет или инструмент для рабочего процесса.',
        documentation: 'Документация',
        github: 'Репозиторий на GitHub',
        npm: 'Пакет NPM',
        versions: title => `Версии пакета ${title}`,
        links: title => `Ссылки: ${title}`,
        registryTooltip: label => label,
        status: {
            released: 'выпущено',
            'in-progress': 'в разработке',
            'coming-soon': 'скоро',
            'not-started': 'не начато',
            abandoned: 'заброшено',
            deprecated: 'устарело',
            maintenance: 'поддерживается',
            new: 'новое',
        },
    },
    community: {
        heading: {
            lead: 'Создано для разработчиков.',
            accent: 'Поддерживается с заботой.',
        },
        intro: 'Аккуратные пакеты, улучшенный поиск и удобные для разработчиков инструменты, чтобы Solar Icons было проще использовать в ваших проектах. Если библиотека вам полезна, звезда на GitHub поможет проекту развиваться.',
        stats: {
            downloads: 'Загрузки npm в неделю',
            icons: 'Всего иконок',
            packages: 'Всего пакетов',
        },
        missingIcon: 'Не хватает иконки?',
        requestIt: 'Запросить её',
    },
    aiTools: {
        heading: {
            lead: 'Дайте вашему агенту',
            accent: 'правильные иконки.',
        },
        intro: 'Установите пакет для вашего фреймворка, а затем используйте MCP, Skill или CLI, чтобы находить точные имена и импорты.',
        action: 'Изучить ИИ-инструменты',
        cards: {
            mcp: 'Прямой доступ к каталогу для Cursor, Claude и ИИ-агентов для кода.',
            skill: 'Правила импорта с учётом фреймворка и точный подбор иконок.',
            cli: 'Мгновенный поиск в терминале и генерация сниппетов для фреймворков.',
        },
    },
    heroRotation: {
        strokeWidth: 'Толщина линии',
        primary: 'Основной',
        duotone: 'Duotone',
        changeCategoryLabel: current => `Сменить категорию иконки, сейчас: ${current}`,
        changeStyleLabel: current => `Сменить стиль иконки, сейчас: ${current}`,
    },
}

export default copy
