import { catalogStats } from '~generated/utils'

import type { HomeCopy } from './types'

const copy: HomeCopy = {
    hero: {
        title: {
            part1: 'Solar Icons를',
            part2: '모던 프레임워크로',
        },
        content: `${catalogStats.formattedIconCount}개의 고유한 아이콘을 6가지 스타일로 제공합니다. 모던 웹 및 모바일 프레임워크용 패키지입니다.`,
        exploreIcons: '아이콘 탐색',
        getStarted: '시작하기',
    },
    features: {
        heading: {
            lead: '모든 사람을 위해',
            accent: '만들었습니다',
        },
        intro: '6가지 비주얼 스타일, 프레임워크별 네이티브 패키지, 자동 완성 타입, AI 지원 문서를 갖춘 완전한 아이콘 세트입니다.',
        cards: {
            explorer: {
                title: '탐색 및 검색',
                description:
                    '1,200개 이상의 아이콘을 카테고리별로 필터링하고, 키워드로 검색하고, 크기와 웨이트를 조절한 뒤 React, Svelte, Vue 등의 코드 스니페트를 복사할 수 있습니다.',
                action: '검색',
            },
            packages: {
                title: '네이티브 프레임워크 패키지',
                description:
                    '프레임워크당 하나의 패키지, 네이티브로 구축했습니다. 래퍼 레이어는 없습니다.',
                action: '패키지',
            },
            styles: {
                title: '6가지 비주얼 스타일',
                description:
                    '얇은 라인부터 솔리드 도형까지, 모든 아이콘이 6가지 스타일로 제공됩니다.',
            },
            aiDocs: {
                title: 'AI 지원 문서',
                description:
                    'AI 에이전트용 컨텍스트 파일 llms.txt와 llms-full.txt를 포함합니다. 어떤 페이지든 Markdown으로 복사해 Claude, ChatGPT, Cursor에 문서를 불러올 수 있습니다.',
                action: 'Docs',
            },
            dx: {
                title: '타입 안전 자동 완성',
                description:
                    'VS Code나 Cursor에서 아이콘 웨이트와 파라미터 자동 완성 제안을 받습니다. 인라인 JSDoc 타입과 구문 강조 코드 미리보기를 제공합니다.',
            },
            figmaLibrary: {
                title: 'Figma 라이브러리',
                description:
                    '편집 가능한 컴포넌트로, 6가지 모든 스타일의 모든 아이콘을 제공합니다.',
                action: '라이브러리 열기',
            },
            figmaPlugin: {
                title: 'Figma 플러그인',
                description: 'Figma를 떠나지 않고 카탈로그를 검색해 아이콘을 삽입할 수 있습니다.',
                action: '플러그인 가져오기',
            },
            framerPlugin: {
                title: 'Framer 플러그인',
                description: 'Framer를 떠나지 않고 카탈로그를 검색해 아이콘을 삽입할 수 있습니다.',
                action: '플러그인 가져오기',
            },
            webflowPlugin: {
                title: 'Webflow 앱',
                comingSoon: '곧 출시',
                unavailable: '아직 사용할 수 없습니다',
            },
        },
        explorerPreview: {
            lightAlt: 'Solar Icons 탐색기 라이트 모드',
            darkAlt: 'Solar Icons 탐색기 다크 모드',
        },
        stylesCarousel:
            '6가지 스타일의 모든 아이콘을 순서대로 표시합니다. 방향키로 이동할 수 있습니다.',
        figmaLibraryPreview: 'Solar 아이콘으로 가득 찬 Figma 파일',
        figmaLibraryFile: '/ 라이브러리',
        pluginPreview: 'Solar Icons 플러그인: 단어를 입력하면 일치하는 아이콘이 표시됩니다',
        pluginSearch: '아이콘 검색',
        docsPreview: {
            copyMarkdown: 'Markdown 복사',
            open: '열기',
            openInGithub: 'GitHub에서 열기',
            viewAsMarkdown: 'Markdown으로 보기',
            openInScira: 'Scira AI에서 열기',
            openInChatgpt: 'ChatGPT에서 열기',
            openInClaude: 'Claude에서 열기',
            openInCursor: 'Cursor에서 열기',
        },
    },
    packages: {
        heading: {
            lead: 'Solar Icons를',
            accent: '통합하세요.',
        },
        intro: '프레임워크 패키지, 독립 에셋, 워크플로 도구 중에서 선택하세요.',
        documentation: '문서',
        github: 'GitHub 저장소',
        npm: 'NPM 패키지',
        versions: title => `${title} 패키지 버전`,
        links: title => `${title} 링크`,
        registryTooltip: label => label,
        status: {
            released: '출시됨',
            'in-progress': '개발 중',
            'coming-soon': '출시 예정',
            'not-started': '미시작',
            abandoned: '중단됨',
            deprecated: '지원 종료',
            maintenance: '유지 보수 중',
            new: '신규',
        },
    },
    community: {
        heading: {
            lead: '개발자를 위해 만들고,',
            accent: '정성껏 관리합니다.',
        },
        intro: '깔끔한 패키지, 개선된 검색, 그리고 프로젝트에서 Solar Icons를 더 쉽게 쓸 수 있게 해주는 개발자 친화 도구를 제공합니다. 도움이 됐다면 GitHub 스타가 프로젝트 성장에 도움이 됩니다.',
        stats: {
            downloads: '주간 npm 다운로드',
            icons: '전체 아이콘',
            packages: '전체 패키지',
        },
        missingIcon: '빠진 아이콘이 있나요?',
        requestIt: '요청하기',
    },
    aiTools: {
        heading: {
            lead: '에이전트에게',
            accent: '올바른 아이콘을.',
        },
        intro: '사용하는 프레임워크 패키지를 설치한 뒤 MCP, Skill, CLI로 정확한 이름과 임포트를 찾으세요.',
        action: 'AI 도구 탐색',
        cards: {
            mcp: 'Cursor, Claude, 코딩 에이전트를 위한 카탈로그 직접 액세스입니다.',
            skill: '프레임워크를 인식하는 임포트 규칙과 정확한 아이콘 매칭을 제공합니다.',
            cli: '터미널에서 즉시 검색하고 프레임워크 스니페트를 생성합니다.',
        },
    },
    heroRotation: {
        strokeWidth: '스트로크 너비',
        primary: '기본 색상',
        duotone: 'Duotone',
        changeCategoryLabel: current => `아이콘 카테고리 변경, 현재 ${current}`,
        changeStyleLabel: current => `아이콘 스타일 변경, 현재 ${current}`,
    },
}

export default copy
