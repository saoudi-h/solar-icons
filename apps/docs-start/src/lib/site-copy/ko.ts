import type { SiteCopy } from './types'

const copy: SiteCopy = {
    nav: {
        documentation: '문서',
        exploreIcons: '아이콘 탐색',
        blog: '블로그',
    },
    header: {
        navigationMenu: '탐색 메뉴',
        primaryNavigation: '주 탐색 메뉴',
        home: 'Solar Icons 홈',
        openNavigation: '탐색 메뉴 열기',
        closeNavigation: '탐색 메뉴 닫기',
        toggleTheme: '테마 전환',
        search: '검색',
    },
    languageMenu: {
        label: '언어 변경',
    },
    version: {
        body: 'v1 문서를 보고 있습니다. Solar Icons v2는 안정 버전이며 CSS 변수, 기본 제공 Duotone, 프레임워크별 패키지를 제공합니다.',
        cta: 'v2 탐색하기',
    },
    github: {
        label: stars => `GitHub의 Solar Icons, 스타 ${stars}개`,
    },
    notFound: {
        body: '이 페이지는 존재하지 않습니다.',
        back: '홈으로 돌아가기',
    },
    share: {
        share: '공유',
        copied: '링크 복사됨',
    },
    rate: {
        question: '이 가이드가 도움이 되었나요?',
        good: '좋아요',
        bad: '아쉬워요',
        thanks: '피드백 감사합니다!',
        viewOnGitHub: 'GitHub에서 보기',
        again: '다시 제출',
        placeholder: '피드백을 입력하세요…',
        submit: '제출',
    },
    footer: {
        bottomText: year =>
            `© ${year} Solar Icons. 코드는 MIT 라이선스, 아이콘은 480 Design(CC BY 4.0)입니다.`,
        labels: {
            Documentation: '문서',
            Community: '커뮤니티',
            Resources: '리소스',
            'Other projects': '다른 프로젝트',
            'Request an icon': '아이콘 요청',
            Contribute: '기여하기',
            Issues: '이슈',
            'Figma library': 'Figma 라이브러리',
            'Figma plugin': 'Figma 플러그인',
            License: '라이선스',
            Changelog: '릴리스 노트',
        },
    },
    blog: {
        title: '블로그',
        description: 'Solar Icons, 인터페이스 디자인, 개발에 관한 글입니다.',
        filterArticles: '글 필터링',
        all: '전체',
        noArticles: '글을 찾을 수 없습니다.',
        viewAll: '모든 글 보기',
        backToBlog: '블로그로 돌아가기',
        moreArticles: '더 많은 글',
        readDocs: '문서 읽기',
        keepReading: '계속 읽기',
        readArticle: '글 읽기',
        draft: '개발 환경에서만 보이는 초안입니다.',
        draftBadge: '초안',
        latestArticles: '최신 글',
        tags: {
            'Icon systems': '아이콘 시스템',
            'Design systems': '디자인 시스템',
            Licensing: '라이선스',
        },
    },
}

export default copy
