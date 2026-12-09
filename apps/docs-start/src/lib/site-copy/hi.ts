import type { SiteCopy } from './types'

const copy: SiteCopy = {
    nav: {
        documentation: 'Документация',
        exploreIcons: 'Иконки',
        blog: 'Блог',
    },
    header: {
        navigationMenu: 'Меню навигации',
        primaryNavigation: 'Основная навигация',
        home: 'Solar Icons — главная',
        openNavigation: 'Открыть меню навигации',
        closeNavigation: 'Закрыть меню навигации',
        toggleTheme: 'Переключить тему',
        search: 'Поиск',
    },
    languageMenu: {
        label: 'Сменить язык',
    },
    version: {
        body: 'Вы просматриваете документацию v1. Стабильная версия Solar Icons v2 включает CSS-переменные, встроенный Duotone и отдельный пакет для каждого фреймворка.',
        cta: 'Перейти к v2',
    },
    github: {
        label: stars => `Solar Icons на GitHub: ${stars} звёзд`,
    },
    notFound: {
        body: 'Эта страница не существует.',
        back: 'На главную',
    },
    share: {
        share: 'Поделиться',
        copied: 'Скопировано',
    },
    rate: {
        question: 'Как вам этот гид?',
        good: 'Хорошо',
        bad: 'Плохо',
        thanks: 'Спасибо за ваш отзыв!',
        viewOnGitHub: 'Смотреть на GitHub',
        again: 'Отправить ещё раз',
        placeholder: 'Оставьте ваш отзыв…',
        submit: 'Отправить',
    },
    footer: {
        bottomText: year =>
            `© ${year} Solar Icons. Код распространяется по лицензии MIT, иконки — по лицензии CC BY 4.0 (480 Design).`,
        labels: {
            Documentation: 'Документация',
            Community: 'Сообщество',
            Resources: 'Ресурсы',
            'Other projects': 'Другие проекты',
            'Request an icon': 'Запросить иконку',
            Contribute: 'Участвовать',
            Issues: 'Задачи',
            'Figma library': 'Библиотека Figma',
            'Figma plugin': 'Плагин Figma',
            License: 'Лицензия',
            Changelog: 'История изменений',
        },
    },
    blog: {
        title: 'Блог',
        description: 'Статьи о Solar Icons, дизайне интерфейсов и разработке.',
        filterArticles: 'Фильтр статей',
        all: 'Все',
        noArticles: 'Статьи не найдены.',
        viewAll: 'Все статьи',
        backToBlog: 'Назад в блог',
        moreArticles: 'Ещё статьи',
        readDocs: 'Читать документацию',
        keepReading: 'Продолжить чтение',
        readArticle: 'Читать статью',
        draft: 'Черновик виден только в режиме разработки.',
        draftBadge: 'Черновик',
        latestArticles: 'Последние статьи',
        tags: {
            'Icon systems': 'Системы иконок',
            'Design systems': 'Дизайн-системы',
            Licensing: 'Лицензирование',
        },
    },
}

export default copy
