import { catalogStats } from '~generated/utils'

import type { HomeCopy } from './types'

const copy: HomeCopy = {
    hero: {
        title: {
            part1: 'Solar Icons',
            part2: 'आधुनिक फ्रेमवर्क के लिए',
        },
        content: `${catalogStats.formattedIconCount} अनूठे आइकन, छह स्टाइल में, आधुनिक वेब और मोबाइल फ्रेमवर्क के लिए पैक किए गए।`,
        exploreIcons: 'आइकन देखें',
        getStarted: 'शुरू करें',
    },
    features: {
        heading: {
            lead: 'सभी के लिए',
            accent: 'बनाया गया',
        },
        intro: 'छह विज़ुअल स्टाइल वाला पूरा आइकन सेट, फ्रंटएंड फ्रेमवर्क के लिए नेटिव पैकेज, ऑटोकंप्लीट टाइपिंग और AI के लिए तैयार दस्तावेज़।',
        cards: {
            explorer: {
                title: 'खोजें और देखें',
                description:
                    '1,200+ आइकन को कैटेगरी के अनुसार फ़िल्टर करें, कीवर्ड से खोजें, साइज़ और वेट समायोजित करें, और React, Svelte, Vue आदि के कोड स्निपेट कॉपी करें।',
                action: 'खोजें',
            },
            packages: {
                title: 'नेटिव फ्रेमवर्क पैकेज',
                description: 'हर फ्रेमवर्क के लिए एक पैकेज, नेटिव रूप से बनाया गया। कोई रैपर लेयर नहीं।',
                action: 'पैकेज',
            },
            styles: {
                title: 'छह विज़ुअल स्टाइल',
                description: 'हर आइकन छह स्टाइल में आता है, हल्की लाइनों से लेकर ठोस आकृतियों तक।',
            },
            aiDocs: {
                title: 'AI-रेडी दस्तावेज़',
                description:
                    'AI एजेंटों के लिए llms.txt और llms-full.txt कॉन्टेक्स्ट फ़ाइलें शामिल हैं। दस्तावेज़ को Claude, ChatGPT या Cursor में लोड करने के लिए किसी भी पेज को Markdown के रूप में कॉपी करें।',
                action: 'दस्तावेज़',
            },
            dx: {
                title: 'टाइप-सेफ़ ऑटोकंप्लीट',
                description:
                    'VS Code या Cursor में आइकन के वेट और पैरामीटर के लिए ऑटोकंप्लीट सुझाव पाएँ। इनलाइन JSDoc टाइपिंग और सिंटैक्स-हाइलाइट किए गए प्रीव्यू की सुविधा।',
            },
            figmaLibrary: {
                title: 'Figma लाइब्रेरी',
                description: 'हर आइकन, सभी छह स्टाइल में, एडिटेबल कंपोनेंट के रूप में।',
                action: 'लाइब्रेरी खोलें',
            },
            figmaPlugin: {
                title: 'Figma प्लगइन',
                description: 'Figma को छोड़े बिना कैटलॉग में खोजें और आइकन डालें।',
                action: 'प्लगइन पाएँ',
            },
            framerPlugin: {
                title: 'Framer प्लगइन',
                description: 'Framer को छोड़े बिना कैटलॉग में खोजें और आइकन डालें।',
                action: 'प्लगइन पाएँ',
            },
            webflowPlugin: {
                title: 'Webflow ऐप',
                comingSoon: 'जल्द आ रहा है',
                unavailable: 'अभी उपलब्ध नहीं है',
            },
        },
        explorerPreview: {
            lightAlt: 'Solar Icons Explorer लाइट मोड में',
            darkAlt: 'Solar Icons Explorer डार्क मोड में',
        },
        stylesCarousel: 'हर आइकन अपनी छह स्टाइल में, एक के बाद एक। आगे बढ़ने के लिए एरो कीज़ का इस्तेमाल करें।',
        figmaLibraryPreview: 'Solar आइकन से भरी Figma फ़ाइल',
        figmaLibraryFile: '/ लाइब्रेरी',
        pluginPreview: 'Solar Icons प्लगइन: कोई शब्द टाइप करें तो मेल खाने वाले आइकन दिखते हैं',
        pluginSearch: 'आइकन खोजें',
        docsPreview: {
            copyMarkdown: 'Markdown कॉपी करें',
            open: 'खोलें',
            openInGithub: 'GitHub में खोलें',
            viewAsMarkdown: 'Markdown के रूप में देखें',
            openInScira: 'Scira AI में खोलें',
            openInChatgpt: 'ChatGPT में खोलें',
            openInClaude: 'Claude में खोलें',
            openInCursor: 'Cursor में खोलें',
        },
    },
    packages: {
        heading: {
            lead: 'Solar Icons को',
            accent: 'इंटीग्रेट करें।',
        },
        intro: 'फ्रेमवर्क पैकेज, स्टैंडअलोन एसेट या वर्कफ़्लो टूल चुनें।',
        documentation: 'दस्तावेज़',
        github: 'GitHub रिपॉज़िटरी',
        npm: 'NPM पैकेज',
        versions: title => `${title} पैकेज वर्शन`,
        links: title => `${title} लिंक`,
        registryTooltip: label => label,
        status: {
            released: 'रिलीज़ किया गया',
            'in-progress': 'विकास में',
            'coming-soon': 'जल्द आएगा',
            'not-started': 'शुरू नहीं हुआ',
            abandoned: 'छोड़ दिया गया',
            deprecated: 'अप्रचलित',
            maintenance: 'रखरखाव',
            new: 'नया',
        },
    },
    community: {
        heading: {
            lead: 'डेवलपर्स के लिए बनाया गया।',
            accent: 'ध्यान से बनाए रखा गया।',
        },
        intro: 'Solar Icons को आपके प्रोजेक्ट में इस्तेमाल करना आसान बनाने के लिए साफ़ पैकेज, बेहतर खोज और डेवलपर-फ्रेंडली टूल। अगर यह आपके काम का है, तो GitHub स्टार देने से प्रोजेक्ट को बढ़ने में मदद मिलती है।',
        stats: {
            downloads: 'हर हफ्ते npm डाउनलोड',
            icons: 'कुल आइकन',
            packages: 'कुल पैकेज',
        },
        missingIcon: 'कोई आइकन गायब है?',
        requestIt: 'आइकन का अनुरोध करें',
    },
    aiTools: {
        heading: {
            lead: 'अपने एजेंट को',
            accent: 'सही आइकन दें।',
        },
        intro: 'अपने फ्रेमवर्क का पैकेज इंस्टॉल करें, फिर सही नाम और इंपोर्ट खोजने के लिए MCP, Skill या CLI का इस्तेमाल करें।',
        action: 'AI टूल देखें',
        cards: {
            mcp: 'Cursor, Claude और कोडिंग एजेंटों के लिए कैटलॉग तक सीधा एक्सेस।',
            skill: 'फ्रेमवर्क के हिसाब से इंपोर्ट नियम और सही आइकन मिलान।',
            cli: 'टर्मिनल में तुरंत खोज और फ्रेमवर्क स्निपेट बनाना।',
        },
    },
    heroRotation: {
        strokeWidth: 'स्ट्रोक की चौड़ाई',
        primary: 'प्राथमिक',
        duotone: 'Duotone',
        changeCategoryLabel: current => `आइकन कैटेगरी बदलें, अभी ${current}`,
        changeStyleLabel: current => `आइकन स्टाइल बदलें, अभी ${current}`,
    },
}

export default copy
