import { catalogStats } from '~generated/utils'

import type { HomeCopy } from './types'

const copy: HomeCopy = {
    hero: {
        title: {
            part1: 'Solar Icons para',
            part2: 'Frameworks Modernos',
        },
        content: `${catalogStats.formattedIconCount} ícones únicos em seis estilos, empacotados para frameworks modernos de web e mobile.`,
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
                title: 'Explore e busque',
                description:
                    'Filtre mais de 1.200 ícones por categoria, busque por palavras-chave, ajuste o tamanho, os pesos e copie trechos de código para React, Svelte, Vue, etc.',
                action: 'Buscar',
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
                    'Inclui arquivos de contexto llms.txt e llms-full.txt para agentes de IA. Copie qualquer página como Markdown para carregar no Claude, ChatGPT ou Cursor.',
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
                description: 'Busque no catálogo e insira ícones sem sair do Figma.',
                action: 'Obter o plugin',
            },
            framerPlugin: {
                title: 'Plugin do Framer',
                description: 'Busque no catálogo e insira ícones sem sair do Framer.',
                action: 'Obter o plugin',
            },
            webflowPlugin: {
                title: 'Aplicativo Webflow',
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
        figmaLibraryPreview: 'Um arquivo do Figma cheio de ícones Solar',
        figmaLibraryFile: '/ Biblioteca',
        pluginPreview: 'O plugin do Solar Icons: ao digitar uma palavra, os ícones aparecem',
        pluginSearch: 'Buscar ícones',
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
        intro: 'Pacotes limpos, busca melhorada e ferramentas pensadas para desenvolvedores que tornam o Solar Icons mais fácil de usar nos seus projetos. Se for útil, uma estrela no GitHub ajuda o projeto a crescer.',
        stats: {
            downloads: 'Downloads semanais no npm',
            icons: 'Ícones no total',
            packages: 'Pacotes no total',
        },
        missingIcon: 'Faltando um ícone?',
        requestIt: 'Solicite',
    },
    aiTools: {
        heading: {
            lead: 'Dê ao seu agente',
            accent: 'os ícones certos.',
        },
        intro: 'Instale o pacote do seu framework e use MCP, Skill ou CLI para encontrar nomes e importações exatos.',
        action: 'Explorar ferramentas de IA',
        cards: {
            mcp: 'Acesso direto ao catálogo para Cursor, Claude e agentes de codificação.',
            skill: 'Regras de importação por framework e correspondência precisa de ícones.',
            cli: 'Busca instantânea no terminal e geração de trechos de código.',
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
