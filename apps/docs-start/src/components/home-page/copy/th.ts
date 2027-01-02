import { catalogStats } from '~generated/utils'

import type { HomeCopy } from './types'

const copy: HomeCopy = {
    hero: {
        title: {
            part1: 'Solar Icons สำหรับ',
            part2: 'เฟรมเวิร์กสมัยใหม่',
        },
        content: `${catalogStats.formattedIconCount} ไอคอนไม่ซ้ำใครใน 6 สไตล์ แพ็กเกจสำหรับเฟรมเวิร์กเว็บและมือถือสมัยใหม่`,
        exploreIcons: 'สำรวจไอคอน',
        getStarted: 'เริ่มต้นใช้งาน',
    },
    features: {
        heading: {
            lead: 'สร้างมาเพื่อ',
            accent: 'ทุกคน',
        },
        intro: 'ชุดไอคอนครบถ้วนพร้อม 6 สไตล์ภาพ แพ็กเกจเฟรมเวิร์กฝั่งเว็บแบบเนทีฟ การเติมข้อความอัตโนมัติแบบมีชนิดข้อมูล และเอกสารที่พร้อมสำหรับ AI',
        cards: {
            explorer: {
                title: 'สำรวจและค้นหา',
                description:
                    'กรองไอคอนมากกว่า 1,200 รายการตามหมวดหมู่ ค้นหาด้วยคำสำคัญ ปรับขนาดและน้ำหนักเส้น แล้วคัดลอกโค้ดตัวอย่างสำหรับ React, Svelte, Vue ฯลฯ',
                action: 'ค้นหา',
            },
            packages: {
                title: 'แพ็กเกจเฟรมเวิร์กแบบเนทีฟ',
                description: 'แพ็กเกจเดียวต่อเฟรมเวิร์ก สร้างขึ้นแบบเนทีฟโดยไม่มีเลเยอร์ครอบ',
                action: 'แพ็กเกจ',
            },
            styles: {
                title: '6 สไตล์ภาพ',
                description: 'ไอคอนทุกตัวมีให้ครบทั้ง 6 สไตล์ ตั้งแต่เส้นบางไปจนถึงรูปทรงทึบ',
            },
            aiDocs: {
                title: 'เอกสารพร้อมสำหรับ AI',
                description:
                    'มาพร้อมไฟล์บริบท llms.txt และ llms-full.txt สำหรับเอเจนต์ AI คัดลอกหน้าใด ๆ เป็น Markdown เพื่อโหลดเอกสารเข้า Claude, ChatGPT หรือ Cursor',
                action: 'เอกสาร',
            },
            dx: {
                title: 'การเติมข้อความอัตโนมัติที่ปลอดภัยด้านชนิดข้อมูล',
                description:
                    'รับคำแนะนำการเติมข้อความอัตโนมัติสำหรับน้ำหนักไอคอนและพารามิเตอร์ใน VS Code หรือ Cursor มีคำจำกัดความชนิดแบบ JSDoc ในบรรทัด และตัวอย่างแสดงพร้อมไฮไลต์ไวยากรณ์',
            },
            figmaLibrary: {
                title: 'คลัง Figma',
                description: 'ไอคอนทุกตัวในครบทั้ง 6 สไตล์ เป็นคอมโพเนนต์ที่แก้ไขได้',
                action: 'เปิดคลัง',
            },
            figmaPlugin: {
                title: 'ปลั๊กอิน Figma',
                description: 'ค้นหาแคตตาล็อกและแทรกไอคอนโดยไม่ต้องออกจาก Figma',
                action: 'รับปลั๊กอิน',
            },
            framerPlugin: {
                title: 'ปลั๊กอิน Framer',
                description: 'ค้นหาแคตตาล็อกและแทรกไอคอนโดยไม่ต้องออกจาก Framer',
                action: 'รับปลั๊กอิน',
            },
            webflowPlugin: {
                title: 'แอป Webflow',
                comingSoon: 'เร็ว ๆ นี้',
                unavailable: 'ยังไม่พร้อมใช้งาน',
            },
        },
        explorerPreview: {
            lightAlt: 'ตัวสำรวจ Solar Icons ในโหมดสว่าง',
            darkAlt: 'ตัวสำรวจ Solar Icons ในโหมดมืด',
        },
        stylesCarousel: 'ไอคอนทุกตัวในครบทั้ง 6 สไตล์ เรียงทีละสไตล์ ใช้ปุ่มลูกศรเพื่อเลื่อนดู',
        figmaLibraryPreview: 'ไฟล์ Figma ที่เต็มไปด้วยไอคอน Solar',
        figmaLibraryFile: '/ คลัง',
        pluginPreview: 'ปลั๊กอิน Solar Icons: พิมพ์คำใดคำหนึ่ง ไอคอนที่ตรงกันจะปรากฏ',
        pluginSearch: 'ค้นหาไอคอน',
        docsPreview: {
            copyMarkdown: 'คัดลอก Markdown',
            open: 'เปิด',
            openInGithub: 'เปิดใน GitHub',
            viewAsMarkdown: 'ดูเป็น Markdown',
            openInScira: 'เปิดใน Scira AI',
            openInChatgpt: 'เปิดใน ChatGPT',
            openInClaude: 'เปิดใน Claude',
            openInCursor: 'เปิดใน Cursor',
        },
    },
    packages: {
        heading: {
            lead: 'ผสานรวม',
            accent: 'Solar Icons.',
        },
        intro: 'เลือกแพ็กเกจเฟรมเวิร์ก ทรัพยากรแบบสแตนด์อโลน หรือเครื่องมือเวิร์กโฟลว์',
        documentation: 'เอกสารประกอบ',
        github: 'ที่เก็บ GitHub',
        npm: 'แพ็กเกจ NPM',
        versions: title => `เวอร์ชันของแพ็กเกจ ${title}`,
        links: title => `ลิงก์ของ ${title}`,
        registryTooltip: label => label,
        status: {
            released: 'เผยแพร่แล้ว',
            'in-progress': 'กำลังดำเนินการ',
            'coming-soon': 'เร็ว ๆ นี้',
            'not-started': 'ยังไม่เริ่ม',
            abandoned: 'ยกเลิกแล้ว',
            deprecated: 'เลิกสนับสนุนแล้ว',
            maintenance: 'กำลังบำรุงรักษา',
            new: 'ใหม่',
        },
    },
    community: {
        heading: {
            lead: 'สร้างมาเพื่อนักพัฒนา',
            accent: 'ดูแลอย่างใส่ใจ',
        },
        intro: 'แพ็กเกจที่สะอาด การค้นหาที่ดีขึ้น และเครื่องมือที่เป็นมิตรกับนักพัฒนา ช่วยให้ใช้ Solar Icons ในโปรเจกต์ของคุณได้ง่ายขึ้น หากพบว่ามีประโยชน์ ดาวบน GitHub จะช่วยสนับสนุนให้โปรเจกต์เติบโตต่อไป',
        stats: {
            downloads: 'ยอดดาวน์โหลด npm รายสัปดาห์',
            icons: 'จำนวนไอคอนทั้งหมด',
            packages: 'จำนวนแพ็กเกจทั้งหมด',
        },
        missingIcon: 'ขาดไอคอนที่ต้องการใช่ไหม?',
        requestIt: 'ขอไอคอนนั้น',
    },
    aiTools: {
        heading: {
            lead: 'ให้เอเจนต์ของคุณ',
            accent: 'มีไอคอนที่เหมาะสม',
        },
        intro: 'ติดตั้งแพ็กเกจสำหรับเฟรมเวิร์กของคุณ จากนั้นใช้ MCP, Skill หรือ CLI เพื่อค้นหาชื่อและคำสั่ง import ที่ถูกต้อง',
        action: 'สำรวจเครื่องมือ AI',
        cards: {
            mcp: 'เข้าถึงแคตตาล็อกได้โดยตรงสำหรับ Cursor, Claude และเอเจนต์เขียนโค้ด',
            skill: 'กฎการ import ที่คำนึงถึงเฟรมเวิร์ก และการจับคู่ไอคอนอย่างแม่นยำ',
            cli: 'ค้นหาในเทอร์มินัลได้ทันที และสร้างโค้ดตัวอย่างตามเฟรมเวิร์ก',
        },
    },
    heroRotation: {
        strokeWidth: 'ความหนาเส้น',
        primary: 'หลัก',
        duotone: 'Duotone',
        changeCategoryLabel: current => `เปลี่ยนหมวดหมู่ไอคอน ปัจจุบันเป็น ${current}`,
        changeStyleLabel: current => `เปลี่ยนสไตล์ไอคอน ปัจจุบันเป็น ${current}`,
    },
}

export default copy
