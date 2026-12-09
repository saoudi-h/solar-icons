import type { SiteCopy } from './types'

const copy: SiteCopy = {
    nav: {
        documentation: 'दस्तावेज़',
        exploreIcons: 'आइकन देखें',
        blog: 'ब्लॉग',
    },
    header: {
        navigationMenu: 'नेविगेशन मेनू',
        primaryNavigation: 'मुख्य नेविगेशन',
        home: 'Solar Icons होम',
        openNavigation: 'नेविगेशन खोलें',
        closeNavigation: 'नेविगेशन बंद करें',
        toggleTheme: 'थीम बदलें',
        search: 'खोज',
    },
    languageMenu: {
        label: 'भाषा बदलें',
    },
    version: {
        body: 'आप v1 दस्तावेज़ देख रहे हैं। Solar Icons v2 अब स्थिर है और CSS वेरिएबल, अंतर्निहित Duotone और हर फ्रेमवर्क के लिए एक पैकेज लाता है।',
        cta: 'v2 देखें',
    },
    github: {
        label: stars => `GitHub पर Solar Icons, ${stars} स्टार`,
    },
    notFound: {
        body: 'यह पेज मौजूद नहीं है।',
        back: 'होम पेज पर वापस जाएँ',
    },
    share: {
        share: 'साझा करें',
        copied: 'कॉपी किया गया',
    },
    rate: {
        question: 'यह गाइड कैसी लगी?',
        good: 'अच्छा',
        bad: 'बुरा',
        thanks: 'आपकी प्रतिक्रिया के लिए धन्यवाद!',
        viewOnGitHub: 'GitHub पर देखें',
        again: 'फिर से भेजें',
        placeholder: 'अपनी प्रतिक्रिया लिखें…',
        submit: 'भेजें',
    },
    footer: {
        bottomText: year =>
            `© ${year} Solar Icons। कोड MIT लाइसेंस के तहत उपलब्ध है, आइकन CC BY 4.0 (480 Design) लाइसेंस के तहत।`,
        labels: {
            Documentation: 'दस्तावेज़',
            Community: 'समुदाय',
            Resources: 'संसाधन',
            'Other projects': 'अन्य प्रोजेक्ट',
            'Request an icon': 'आइकन का अनुरोध करें',
            Contribute: 'योगदान दें',
            Issues: 'समस्याएँ',
            'Figma library': 'Figma लाइब्रेरी',
            'Figma plugin': 'Figma प्लगइन',
            License: 'लाइसेंस',
            Changelog: 'बदलावों का इतिहास',
        },
    },
    blog: {
        title: 'ब्लॉग',
        description: 'Solar Icons, इंटरफ़ेस डिज़ाइन और डेवलपमेंट से जुड़े लेख।',
        filterArticles: 'लेख फ़िल्टर करें',
        all: 'सभी',
        noArticles: 'कोई लेख नहीं मिला।',
        viewAll: 'सभी लेख देखें',
        backToBlog: 'ब्लॉग पर वापस',
        moreArticles: 'और लेख',
        readDocs: 'दस्तावेज़ पढ़ें',
        keepReading: 'पढ़ना जारी रखें',
        readArticle: 'लेख पढ़ें',
        draft: 'ड्राफ़्ट केवल डेवलपमेंट में दिखाई देता है।',
        draftBadge: 'ड्राफ़्ट',
        latestArticles: 'नवीनतम लेख',
        tags: {
            'Icon systems': 'आइकन सिस्टम',
            'Design systems': 'डिज़ाइन सिस्टम',
            Licensing: 'लाइसेंसिंग',
        },
    },
}

export default copy
