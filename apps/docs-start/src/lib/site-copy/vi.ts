import type { SiteCopy } from './types'

const copy: SiteCopy = {
    nav: {
        documentation: 'Tài liệu',
        exploreIcons: 'Khám phá biểu tượng',
        blog: 'Blog',
    },
    header: {
        navigationMenu: 'Menu điều hướng',
        primaryNavigation: 'Điều hướng chính',
        home: 'Trang chủ Solar Icons',
        openNavigation: 'Mở điều hướng',
        closeNavigation: 'Đóng điều hướng',
        toggleTheme: 'Chuyển đổi chủ đề',
        search: 'Tìm kiếm',
    },
    languageMenu: {
        label: 'Thay đổi ngôn ngữ',
    },
    version: {
        body: 'Bạn đang xem tài liệu v1. Solar Icons v2 hiện đã ổn định và mang đến biến CSS, Duotone tích hợp sẵn cùng một gói riêng cho mỗi framework.',
        cta: 'Khám phá v2',
    },
    github: {
        label: stars => `Solar Icons trên GitHub, ${stars} sao`,
    },
    notFound: {
        body: 'Trang này không tồn tại.',
        back: 'Về trang chủ',
    },
    share: {
        share: 'Chia sẻ',
        copied: 'Đã sao chép',
    },
    rate: {
        question: 'Bạn thấy hướng dẫn này thế nào?',
        good: 'Tốt',
        bad: 'Không tốt',
        thanks: 'Cảm ơn bạn đã phản hồi!',
        viewOnGitHub: 'Xem trên GitHub',
        again: 'Gửi lại',
        placeholder: 'Nhập phản hồi của bạn…',
        submit: 'Gửi',
    },
    footer: {
        bottomText: year =>
            `© ${year} Solar Icons. Mã nguồn theo giấy phép MIT, biểu tượng theo giấy phép CC BY 4.0 (480 Design).`,
        labels: {
            Documentation: 'Tài liệu',
            Community: 'Cộng đồng',
            Resources: 'Tài nguyên',
            'Other projects': 'Các dự án khác',
            'Request an icon': 'Yêu cầu biểu tượng',
            Contribute: 'Đóng góp',
            Issues: 'Vấn đề',
            'Figma library': 'Thư viện Figma',
            'Figma plugin': 'Plugin Figma',
            License: 'Giấy phép',
            Changelog: 'Nhật ký thay đổi',
        },
    },
    blog: {
        title: 'Blog',
        description: 'Bài viết về Solar Icons, thiết kế giao diện và phát triển.',
        filterArticles: 'Lọc bài viết',
        all: 'Tất cả',
        noArticles: 'Không tìm thấy bài viết nào.',
        viewAll: 'Xem tất cả bài viết',
        backToBlog: 'Quay lại blog',
        moreArticles: 'Bài viết khác',
        readDocs: 'Đọc tài liệu',
        keepReading: 'Tiếp tục đọc',
        readArticle: 'Đọc bài viết',
        draft: 'Bản nháp chỉ hiển thị trong môi trường phát triển.',
        draftBadge: 'Bản nháp',
        latestArticles: 'Bài viết mới nhất',
        tags: {
            'Icon systems': 'Hệ thống biểu tượng',
            'Design systems': 'Hệ thống thiết kế',
            Licensing: 'Cấp phép',
        },
    },
}

export default copy
