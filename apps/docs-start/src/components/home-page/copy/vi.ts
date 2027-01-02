import { catalogStats } from '~generated/utils'

import type { HomeCopy } from './types'

const copy: HomeCopy = {
    hero: {
        title: {
            part1: 'Solar Icons cho',
            part2: 'framework hiện đại',
        },
        content: `${catalogStats.formattedIconCount} biểu tượng độc đáo trong sáu phong cách, đóng gói cho các framework web và mobile hiện đại.`,
        exploreIcons: 'Khám phá biểu tượng',
        getStarted: 'Bắt đầu',
    },
    features: {
        heading: {
            lead: 'Được xây dựng cho',
            accent: 'mọi người',
        },
        intro: 'Bộ biểu tượng hoàn chỉnh với sáu phong cách trực quan, các gói native cho framework frontend, định nghĩa kiểu phục vụ tự động hoàn thành và tài liệu sẵn sàng cho AI.',
        cards: {
            explorer: {
                title: 'Khám phá và tìm kiếm',
                description:
                    'Lọc hơn 1.200 biểu tượng theo danh mục, tìm kiếm theo từ khóa, điều chỉnh kích thước và độ dày nét, rồi sao chép đoạn mã cho React, Svelte, Vue, v.v.',
                action: 'Tìm kiếm',
            },
            packages: {
                title: 'Các gói framework native',
                description: 'Một gói cho mỗi framework, được xây dựng native. Không có lớp bọc.',
                action: 'Các gói',
            },
            styles: {
                title: 'Sáu phong cách trực quan',
                description:
                    'Mọi biểu tượng đều có sáu phong cách, từ đường nét mảnh đến hình khối đặc.',
            },
            aiDocs: {
                title: 'Tài liệu sẵn sàng cho AI',
                description:
                    'Bao gồm các tệp ngữ cảnh llms.txt và llms-full.txt cho các tác nhân AI. Sao chép bất kỳ trang nào dưới dạng Markdown để tải tài liệu vào Claude, ChatGPT hoặc Cursor.',
                action: 'Tài liệu',
            },
            dx: {
                title: 'Tự động hoàn thành an toàn về kiểu',
                description:
                    'Nhận gợi ý tự động hoàn thành cho trọng số biểu tượng và tham số trong VS Code hoặc Cursor. Có định nghĩa kiểu JSDoc nội tuyến và bản xem trước với tô sáng cú pháp.',
            },
            figmaLibrary: {
                title: 'Thư viện Figma',
                description:
                    'Mọi biểu tượng, trong cả sáu phong cách, dưới dạng thành phần có thể chỉnh sửa.',
                action: 'Mở thư viện',
            },
            figmaPlugin: {
                title: 'Plugin Figma',
                description: 'Tìm kiếm danh mục và chèn biểu tượng mà không cần rời khỏi Figma.',
                action: 'Lấy plugin',
            },
            framerPlugin: {
                title: 'Plugin Framer',
                description: 'Tìm kiếm danh mục và chèn biểu tượng mà không cần rời khỏi Framer.',
                action: 'Lấy plugin',
            },
            webflowPlugin: {
                title: 'Ứng dụng Webflow',
                comingSoon: 'Sắp ra mắt',
                unavailable: 'Chưa khả dụng',
            },
        },
        explorerPreview: {
            lightAlt: 'Solar Icons Explorer ở chế độ sáng',
            darkAlt: 'Solar Icons Explorer ở chế độ tối',
        },
        stylesCarousel:
            'Mọi biểu tượng trong sáu phong cách của nó, lần lượt từng cái một. Dùng phím mũi tên để di chuyển.',
        figmaLibraryPreview: 'Một tệp Figma đầy biểu tượng Solar',
        figmaLibraryFile: '/ Thư viện',
        pluginPreview: 'Plugin Solar Icons: nhập một từ sẽ hiện các biểu tượng khớp',
        pluginSearch: 'Tìm kiếm biểu tượng',
        docsPreview: {
            copyMarkdown: 'Sao chép Markdown',
            open: 'Mở',
            openInGithub: 'Mở trong GitHub',
            viewAsMarkdown: 'Xem dưới dạng Markdown',
            openInScira: 'Mở trong Scira AI',
            openInChatgpt: 'Mở trong ChatGPT',
            openInClaude: 'Mở trong Claude',
            openInCursor: 'Mở trong Cursor',
        },
    },
    packages: {
        heading: {
            lead: 'Tích hợp',
            accent: 'Solar Icons.',
        },
        intro: 'Chọn một gói framework, tài nguyên độc lập hoặc công cụ quy trình làm việc.',
        documentation: 'Tài liệu',
        github: 'Kho lưu trữ GitHub',
        npm: 'Gói NPM',
        versions: title => `Các phiên bản của gói ${title}`,
        links: title => `Liên kết ${title}`,
        registryTooltip: label => label,
        status: {
            released: 'đã phát hành',
            'in-progress': 'đang thực hiện',
            'coming-soon': 'sắp ra mắt',
            'not-started': 'chưa bắt đầu',
            abandoned: 'đã bỏ',
            deprecated: 'đã ngừng hỗ trợ',
            maintenance: 'đang bảo trì',
            new: 'mới',
        },
    },
    community: {
        heading: {
            lead: 'Được xây dựng cho lập trình viên.',
            accent: 'Duy trì tận tâm.',
        },
        intro: 'Các gói sạch, tìm kiếm được cải thiện và công cụ thân thiện với lập trình viên giúp Solar Icons dễ dùng hơn trong dự án của bạn. Nếu thấy hữu ích, một sao trên GitHub sẽ giúp dự án phát triển.',
        stats: {
            downloads: 'Lượt tải npm hàng tuần',
            icons: 'Tổng số biểu tượng',
            packages: 'Tổng số gói',
        },
        missingIcon: 'Thiếu một biểu tượng?',
        requestIt: 'Yêu cầu biểu tượng',
    },
    aiTools: {
        heading: {
            lead: 'Trao cho tác nhân của bạn',
            accent: 'biểu tượng phù hợp.',
        },
        intro: 'Cài đặt gói cho framework của bạn, rồi dùng MCP, Skill hoặc CLI để tìm đúng tên và lệnh import.',
        action: 'Khám phá công cụ AI',
        cards: {
            mcp: 'Truy cập danh mục trực tiếp cho Cursor, Claude và các tác nhân lập trình.',
            skill: 'Quy tắc import theo framework và khớp biểu tượng chính xác.',
            cli: 'Tìm kiếm ngay trong terminal và tạo đoạn mã theo framework.',
        },
    },
    heroRotation: {
        strokeWidth: 'Độ dày nét',
        primary: 'Chính',
        duotone: 'Duotone',
        changeCategoryLabel: current => `Đổi danh mục biểu tượng, hiện tại ${current}`,
        changeStyleLabel: current => `Đổi phong cách biểu tượng, hiện tại ${current}`,
    },
}

export default copy
