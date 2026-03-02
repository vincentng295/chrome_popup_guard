const translations = {
    en: {
        title: "This site wants to open a new tab",
        allow: "Allow",
        deny_once: "Deny",
        always_allow: "Always Allow",
        always_deny: "Always Deny",
        whitelist: "Whitelist",
        blacklist: "Blacklist",
        language: "Language",
        remove: "Remove",
        reset: "Reset All"
    },
    vi: {
        title: "Trang muốn mở tab mới",
        allow: "Cho phép",
        deny_once: "Từ chối",
        always_allow: "Luôn cho phép",
        always_deny: "Luôn từ chối",
        whitelist: "Danh sách cho phép",
        blacklist: "Danh sách từ chối",
        language: "Ngôn ngữ",
        remove: "Xóa",
        reset: "Xóa tất cả"
    }
};

function detectLanguage(callback) {
    chrome.storage.local.get(["language"], (result) => {
        if (result.language) {
            callback(result.language);
        } else {
            const browserLang = chrome.i18n.getUILanguage();
            callback(browserLang.startsWith("vi") ? "vi" : "en");
        }
    });
}

function setLanguage(lang) {
    chrome.storage.local.set({ language: lang });
}

function t(lang, key) {
    return translations[lang][key] || key;
}