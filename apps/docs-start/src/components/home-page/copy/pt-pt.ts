import { catalogStats } from '~generated/utils'

import type { HomeCopy } from './types'

const copy: HomeCopy = {
    hero: {
        title: {
            part1: 'Solar Icons para',
            part2: 'Frameworks Modernos',
        },
        content: `${catalogStats.formattedIconCount} ícones únicos em seis estilos, incluídos em pacotes para frameworks modernos de web e dispositivos móveis.`,
        exploreIcons: 'Explorar ícones',
        getStarted: 'Primeiros passos',
    },
    features: {
        heading: {
            lead: 'Feito para',
            accent: 'Todos',
        },
        intro: 'Um conjunto completo de ícones com seis estilos visuais, pacotes nativos por framework, tipos com autocompletar e documentação pronta para IA.',
        cards: {
            explorer: {
                title: 'Explora e pesquisa',
                description:
                    'Filtra mais de 1.200 ícones por categoria, pesquisa por palavras-chave, ajusta o tamanho, os pesos e copia trechos de código para React, Svelte, Vue, etc.',
                action: 'Pesquisar',
            },
            packages: {
                title: 'Pacotes por framework',
                description: 'Um pacote por framework, criado de forma nativa. Sem camadas extras.',
                action: 'Pacotes',
            },
            styles: {
                title: 'Seis estilos visuais',
                description: 'Cada ícone em seis estilos, de linhas finas a formas sólidas.',
            },
            aiDocs: {
                title: 'Documentação pronta para IA',
                description:
                    'Inclui ficheiros de contexto llms.txt e llms-full.txt para agentes de IA. Copia qualquer página como Markdown para carregares no Claude, ChatGPT ou Cursor.',
                action: 'Docs',
            },
            dx: {
                title: 'Autocompletar com tipos',
                description:
                    'Sugestões de autocompletar para os pesos de ícones no VS Code ou Cursor. Com JSDoc inline e prévias de código com sintaxe destacada.',
            },
            figmaLibrary: {
                title: 'Biblioteca do Figma',
                description: 'Cada ícone, nos seis estilos, como componentes editáveis.',
                action: 'Abrir a biblioteca',
            },
            figmaPlugin: {
                title: 'Plugin do Figma',
                description: 'Pesquisa no catálogo e insere ícones sem saíres do Figma.',
                action: 'Obter o plugin',
            },
            framerPlugin: {
                title: 'Plugin do Framer',
                description: 'Pesquisa no catálogo e insere ícones sem saíres do Framer.',
                action: 'Obter o plugin',
            },
            webflowPlugin: {
                title: 'Aplicação Webflow',
                comingSoon: 'Em breve',
                unavailable: 'Ainda não disponível',
            },
        },
        explorerPreview: {
            lightAlt: 'Explorador do Solar Icons no modo claro',
            darkAlt: 'Explorador do Solar Icons no modo escuro',
        },
        stylesCarousel:
            'Cada ícone nos seus seis estilos, um após o outro. Use as setas do teclado para navegar.',
        figmaLibraryPreview: 'Um ficheiro do Figma cheio de ícones Solar',
        figmaLibraryFile: '/ Biblioteca',
        pluginPreview: 'O plugin do Solar Icons: ao digitar uma palavra, os ícones aparecem',
        pluginSearch: 'Pesquisar ícones',
        docsPreview: {
            copyMarkdown: 'Copiar Markdown',
            open: 'Abrir',
            openInGithub: 'Abrir no GitHub',
            viewAsMarkdown: 'Ver como Markdown',
            openInScira: 'Abrir no Scira AI',
            openInChatgpt: 'Abrir no ChatGPT',
            openInClaude: 'Abrir no Claude',
            openInCursor: 'Abrir no Cursor',
        },
    },
    packages: {
        heading: {
            lead: 'Integre',
            accent: 'Solar Icons.',
        },
        intro: 'Escolha um pacote de framework, um recurso independente ou uma ferramenta de fluxo de trabalho.',
        documentation: 'Documentação',
        github: 'Repositório no GitHub',
        npm: 'Pacote no NPM',
        versions: title => `Versões do pacote ${title}`,
        links: title => `Links de ${title}`,
        registryTooltip: label => label,
        status: {
            released: 'publicado',
            'in-progress': 'em andamento',
            'coming-soon': 'em breve',
            'not-started': 'não iniciado',
            abandoned: 'abandonado',
            deprecated: 'obsoleto',
            maintenance: 'manutenção',
            new: 'novo',
        },
    },
    community: {
        heading: {
            lead: 'Feito para desenvolvedores.',
            accent: 'Mantido com cuidado.',
        },
        intro: 'Pacotes limpos, pesquisa melhorada e ferramentas pensadas para desenvolvedores que tornam o Solar Icons mais fácil de usar nos teus projetos. Se for útil, uma estrela no GitHub ajudará o projeto a crescer.',
        stats: {
            downloads: 'Downloads semanais no npm',
            icons: 'Ícones no total',
            packages: 'Pacotes no total',
        },
        missingIcon: 'Faltando um ícone?',
        requestIt: 'Solicita',
    },
    aiTools: {
        heading: {
            lead: 'Dá ao teu agente',
            accent: 'os ícones certos.',
        },
        intro: 'Instala o pacote do teu framework e usa MCP, Skill ou CLI para encontrar nomes e importações exatos.',
        action: 'Explorar ferramentas de IA',
        cards: {
            mcp: 'Acesso direto ao catálogo para Cursor, Claude e agentes de codificação.',
            skill: 'Regras de importação por framework e correspondência precisa de ícones.',
            cli: 'Pesquisa instantânea no terminal e geração de trechos de código.',
        },
    },
    heroRotation: {
        strokeWidth: 'Espessura do traço',
        primary: 'Primário',
        duotone: 'Duotone',
        changeCategoryLabel: current => `Alterar a categoria do ícone, atualmente ${current}`,
        changeStyleLabel: current => `Alterar o estilo do ícone, atualmente ${current}`,
    },
}

export default copy
