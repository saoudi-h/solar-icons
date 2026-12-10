import type { SiteCopy } from './types'

const copy: SiteCopy = {
    nav: {
        documentation: 'เอกสารประกอบ',
        exploreIcons: 'สำรวจไอคอน',
        blog: 'บล็อก',
    },
    header: {
        navigationMenu: 'เมนูนำทาง',
        primaryNavigation: 'เมนูนำทางหลัก',
        home: 'หน้าแรกของ Solar Icons',
        openNavigation: 'เปิดเมนูนำทาง',
        closeNavigation: 'ปิดเมนูนำทาง',
        toggleTheme: 'สลับธีม',
        search: 'ค้นหา',
    },
    languageMenu: {
        label: 'เปลี่ยนภาษา',
    },
    version: {
        body: 'คุณกำลังดูเอกสาร v1 อยู่ Solar Icons v2 มีสถานะเสถียรแล้ว พร้อมตัวแปร CSS, Duotone แบบในตัว และแพ็กเกจแยกตามเฟรมเวิร์ก',
        cta: 'สำรวจ v2',
    },
    github: {
        label: stars => `Solar Icons บน GitHub, ${stars} ดาว`,
    },
    notFound: {
        body: 'หน้านี้ไม่มีอยู่',
        back: 'กลับไปหน้าแรก',
    },
    share: {
        share: 'แชร์',
        copied: 'คัดลอกแล้ว',
    },
    rate: {
        question: 'คู่มือนี้เป็นอย่างไร?',
        good: 'ดี',
        bad: 'ไม่ดี',
        thanks: 'ขอบคุณสำหรับความคิดเห็นของคุณ!',
        viewOnGitHub: 'ดูบน GitHub',
        again: 'ส่งอีกครั้ง',
        placeholder: 'เขียนความคิดเห็นของคุณ…',
        submit: 'ส่ง',
    },
    footer: {
        bottomText: year =>
            `© ${year} Solar Icons โค้ดอยู่ภายใต้ลิขสิทธิ์ MIT ไอคอนอยู่ภายใต้ลิขสิทธิ์ CC BY 4.0 (480 Design)`,
        labels: {
            Documentation: 'เอกสารประกอบ',
            Community: 'ชุมชน',
            Resources: 'ทรัพยากร',
            'Other projects': 'โปรเจกต์อื่น ๆ',
            'Request an icon': 'ขอไอคอน',
            Contribute: 'มีส่วนร่วม',
            Issues: 'ปัญหา',
            'Figma library': 'คลัง Figma',
            'Figma plugin': 'ปลั๊กอิน Figma',
            License: 'ลิขสิทธิ์',
            Changelog: 'บันทึกการเปลี่ยนแปลง',
        },
    },
    blog: {
        title: 'บล็อก',
        description: 'บทความเกี่ยวกับ Solar Icons การออกแบบอินเทอร์เฟซ และการพัฒนา',
        filterArticles: 'กรองบทความ',
        all: 'ทั้งหมด',
        noArticles: 'ไม่พบบทความ',
        viewAll: 'ดูบทความทั้งหมด',
        backToBlog: 'กลับไปที่บล็อก',
        moreArticles: 'บทความเพิ่มเติม',
        readDocs: 'อ่านเอกสาร',
        keepReading: 'อ่านต่อ',
        readArticle: 'อ่านบทความ',
        draft: 'ฉบับร่างจะมองเห็นได้เฉพาะในสภาพแวดล้อมการพัฒนา',
        draftBadge: 'ฉบับร่าง',
        latestArticles: 'บทความล่าสุด',
        tags: {
            'Icon systems': 'ระบบไอคอน',
            'Design systems': 'ระบบการออกแบบ',
            Licensing: 'ลิขสิทธิ์',
        },
    },
}

export default copy
