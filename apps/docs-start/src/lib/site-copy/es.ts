import type { SiteCopy } from './types'

const copy: SiteCopy = {
    nav: {
        documentation: 'Documentación',
        exploreIcons: 'Explorar iconos',
        blog: 'Blog',
    },
    header: {
        navigationMenu: 'Menú de navegación',
        primaryNavigation: 'Navegación principal',
        home: 'Inicio de Solar Icons',
        openNavigation: 'Abrir el menú',
        closeNavigation: 'Cerrar el menú',
        toggleTheme: 'Cambiar de tema',
        search: 'Buscar',
    },
    languageMenu: {
        label: 'Cambiar de idioma',
    },
    version: {
        body: 'Estás viendo la documentación de la v1. Solar Icons v2 ya es estable y trae variables CSS, duotone integrado y un paquete por framework.',
        cta: 'Descubrir la v2',
    },
    github: {
        label: stars => `Solar Icons en GitHub, ${stars} estrellas`,
    },
    notFound: {
        body: 'Esta página no existe.',
        back: 'Volver al inicio',
    },
    share: {
        share: 'Compartir',
        copied: 'Enlace copiado',
    },
    rate: {
        question: '¿Te ha ayudado esta guía?',
        good: 'Sí',
        bad: 'No',
        thanks: '¡Gracias por tu opinión!',
        viewOnGitHub: 'Ver en GitHub',
        again: 'Enviar otra opinión',
        placeholder: 'Deja tu opinión…',
        submit: 'Enviar',
    },
    footer: {
        bottomText: year =>
            `© ${year} Solar Icons. Código bajo licencia MIT. Iconos de 480 Design (CC BY 4.0).`,
        labels: {
            Documentation: 'Documentación',
            Community: 'Comunidad',
            Resources: 'Recursos',
            'Other projects': 'Otros proyectos',
            'Request an icon': 'Solicitar un icono',
            Contribute: 'Contribuir',
            Issues: 'Incidencias',
            'Figma library': 'Biblioteca de Figma',
            'Figma plugin': 'Plugin de Figma',
            License: 'Licencia',
            Changelog: 'Notas de versión',
        },
    },
    blog: {
        title: 'Blog',
        description: 'Artículos sobre Solar Icons, diseño de interfaces y desarrollo.',
        filterArticles: 'Filtrar artículos',
        all: 'Todos',
        noArticles: 'Sin artículos.',
        viewAll: 'Ver todos los artículos',
        backToBlog: 'Volver al blog',
        moreArticles: 'Más artículos',
        readDocs: 'Leer la documentación',
        keepReading: 'Sigue leyendo',
        readArticle: 'Leer el artículo',
        draft: 'Borrador visible en desarrollo.',
        draftBadge: 'Borrador',
        latestArticles: 'Últimos artículos',
        tags: {
            'Icon systems': 'Sistemas de iconos',
            'Design systems': 'Sistemas de diseño',
            Licensing: 'Licencias',
        },
    },
}

export default copy
