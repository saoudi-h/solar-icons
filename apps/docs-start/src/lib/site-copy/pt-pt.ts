import type { SiteCopy } from './types'

const copy: SiteCopy = {
    nav: {
        documentation: 'Documentação',
        exploreIcons: 'Explorar ícones',
        blog: 'Blog',
    },
    header: {
        navigationMenu: 'Menu de navegação',
        primaryNavigation: 'Navegação principal',
        home: 'Página inicial do Solar Icons',
        openNavigation: 'Abrir o menu',
        closeNavigation: 'Fechar o menu',
        toggleTheme: 'Alternar tema',
        search: 'Pesquisar',
    },
    languageMenu: {
        label: 'Mudar de idioma',
    },
    version: {
        body: 'Estás a ver a documentação da v1. O Solar Icons v2 já é estável e inclui variáveis CSS, duotone integrado e um pacote por framework.',
        cta: 'Conhecer a v2',
    },
    github: {
        label: stars => `Solar Icons no GitHub, ${stars} estrelas`,
    },
    notFound: {
        body: 'Esta página não existe.',
        back: 'Voltar à página inicial',
    },
    share: {
        share: 'Partilhar',
        copied: 'Link copiado',
    },
    rate: {
        question: 'Este guia ajudou-te?',
        good: 'Sim',
        bad: 'Não',
        thanks: 'Obrigado pelo teu feedback!',
        viewOnGitHub: 'Ver no GitHub',
        again: 'Enviar outro feedback',
        placeholder: 'Deixa o teu feedback…',
        submit: 'Enviar',
    },
    footer: {
        bottomText: year =>
            `© ${year} Solar Icons. Código sob licença MIT. Ícones de 480 Design (CC BY 4.0).`,
        labels: {
            Documentation: 'Documentação',
            Community: 'Comunidade',
            Resources: 'Recursos',
            'Other projects': 'Outros projetos',
            'Request an icon': 'Solicitar um ícone',
            Contribute: 'Contribuir',
            Issues: 'Problemas',
            'Figma library': 'Biblioteca do Figma',
            'Figma plugin': 'Plugin do Figma',
            License: 'Licença',
            Changelog: 'Notas de versão',
        },
    },
    blog: {
        title: 'Blog',
        description: 'Artigos sobre Solar Icons, design de interfaces e desenvolvimento.',
        filterArticles: 'Filtrar artigos',
        all: 'Todos',
        noArticles: 'Nenhum artigo encontrado.',
        viewAll: 'Ver todos os artigos',
        backToBlog: 'Voltar ao blog',
        moreArticles: 'Mais artigos',
        readDocs: 'Ler a documentação',
        keepReading: 'Continua a ler',
        readArticle: 'Ler o artigo',
        draft: 'Rascunho visível em desenvolvimento.',
        draftBadge: 'Rascunho',
        latestArticles: 'Artigos recentes',
        tags: {
            'Icon systems': 'Sistemas de ícones',
            'Design systems': 'Sistemas de design',
            Licensing: 'Licenças',
        },
    },
}

export default copy
