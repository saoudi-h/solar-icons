import { catalogStats } from '~generated/utils'

import type { HomeCopy } from './types'

const copy: HomeCopy = {
    hero: {
        title: {
            part1: 'Solar Icons para',
            part2: 'Frameworks Modernos',
        },
        content: `${catalogStats.formattedIconCount} iconos únicos en seis estilos, empaquetados para frameworks modernos de web y móvil.`,
        exploreIcons: 'Explorar iconos',
        getStarted: 'Primeros pasos',
    },
    features: {
        heading: {
            lead: 'Hecho para',
            accent: 'Todos',
        },
        intro: 'Un set completo de iconos con seis estilos visuales, paquetes nativos por framework, tipados con autocompletado y documentación lista para IA.',
        cards: {
            explorer: {
                title: 'Explora y busca',
                description:
                    'Filtra más de 1.200 iconos por categoría, busca por palabras clave, ajusta el tamaño, los pesos y copia fragmentos de código para React, Svelte, Vue, etc.',
                action: 'Buscar',
            },
            packages: {
                title: 'Paquetes por framework',
                description:
                    'Un paquete por framework, creado de forma nativa. Sin capas envolventes.',
                action: 'Paquetes',
            },
            styles: {
                title: 'Seis estilos visuales',
                description: 'Cada icono en seis estilos, de líneas finas a formas sólidas.',
            },
            aiDocs: {
                title: 'Documentación lista para IA',
                description:
                    'Incluye archivos de contexto llms.txt y llms-full.txt para agentes de IA. Copia cualquier página como Markdown para cargarla en Claude, ChatGPT o Cursor.',
                action: 'Docs',
            },
            dx: {
                title: 'Autocompletado con tipos',
                description:
                    'Sugerencias de autocompletado para los pesos de iconos en VS Code o Cursor. Con JSDoc inline y vistas previas de código con sintaxis resaltada.',
            },
            figmaLibrary: {
                title: 'Biblioteca de Figma',
                description: 'Cada icono, en los seis estilos, como componentes editables.',
                action: 'Abrir la biblioteca',
            },
            figmaPlugin: {
                title: 'Plugin de Figma',
                description: 'Busca en el catálogo e inserta iconos sin salir de Figma.',
                action: 'Obtener el plugin',
            },
            framerPlugin: {
                title: 'Plugin de Framer',
                description: 'Busca en el catálogo e inserta iconos sin salir de Framer.',
                action: 'Obtener el plugin',
            },
            webflowPlugin: {
                title: 'Aplicación de Webflow',
                comingSoon: 'Próximamente',
                unavailable: 'Aún no disponible',
            },
        },
        explorerPreview: {
            lightAlt: 'Explorador de Solar Icons en modo claro',
            darkAlt: 'Explorador de Solar Icons en modo oscuro',
        },
        stylesCarousel:
            'Cada icono en sus seis estilos, uno tras otro. Usa las flechas del teclado para moverte.',
        figmaLibraryPreview: 'Un archivo de Figma lleno de iconos Solar',
        figmaLibraryFile: '/ Biblioteca',
        pluginPreview: 'El plugin de Solar Icons: al escribir una palabra aparecen los iconos',
        pluginSearch: 'Buscar iconos',
        docsPreview: {
            copyMarkdown: 'Copiar Markdown',
            open: 'Abrir',
            openInGithub: 'Abrir en GitHub',
            viewAsMarkdown: 'Ver como Markdown',
            openInScira: 'Abrir en Scira AI',
            openInChatgpt: 'Abrir en ChatGPT',
            openInClaude: 'Abrir en Claude',
            openInCursor: 'Abrir en Cursor',
        },
    },
    packages: {
        heading: {
            lead: 'Integra',
            accent: 'Solar Icons.',
        },
        intro: 'Elige un paquete de framework, un recurso independiente o una herramienta de flujo de trabajo.',
        documentation: 'Documentación',
        github: 'Repositorio en GitHub',
        npm: 'Paquete en NPM',
        versions: title => `Versiones del paquete ${title}`,
        links: title => `Enlaces de ${title}`,
        registryTooltip: label => label,
        status: {
            released: 'publicado',
            'in-progress': 'en curso',
            'coming-soon': 'próximamente',
            'not-started': 'no iniciado',
            abandoned: 'abandonado',
            deprecated: 'obsoleto',
            maintenance: 'mantenimiento',
            new: 'nuevo',
        },
    },
    community: {
        heading: {
            lead: 'Hecho para desarrolladores.',
            accent: 'Mantenido con cuidado.',
        },
        intro: 'Paquetes limpios, mejor búsqueda y herramientas pensadas para desarrolladores que hacen Solar Icons más fácil de usar en tus proyectos. Si te resulta útil, una estrella en GitHub ayuda al proyecto a crecer.',
        stats: {
            downloads: 'Descargas semanales en npm',
            icons: 'Iconos totales',
            packages: 'Paquetes totales',
        },
        missingIcon: '¿Falta un icono?',
        requestIt: 'Solicítalo',
    },
    aiTools: {
        heading: {
            lead: 'Dale a tu agente',
            accent: 'los iconos correctos.',
        },
        intro: 'Instala el paquete de tu framework y usa MCP, Skill o CLI para encontrar nombres e importaciones exactos.',
        action: 'Explorar herramientas de IA',
        cards: {
            mcp: 'Acceso directo al catálogo para Cursor, Claude y agentes de codificación.',
            skill: 'Reglas de importación según el framework y coincidencias precisas de iconos.',
            cli: 'Búsqueda instantánea en terminal y generación de fragmentos de código.',
        },
    },
    heroRotation: {
        strokeWidth: 'Grosor del trazo',
        primary: 'Primario',
        duotone: 'Duotone',
        changeCategoryLabel: current => `Cambiar la categoría del icono, actualmente ${current}`,
        changeStyleLabel: current => `Cambiar el estilo del icono, actualmente ${current}`,
    },
}

export default copy
