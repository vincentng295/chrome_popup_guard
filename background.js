let pendingUrl = null;
let pendingDomain = null;

chrome.webNavigation.onCreatedNavigationTarget.addListener(function(details) {

    if (!details.url) return;

    try {
        const urlObj = new URL(details.url);
        pendingDomain = urlObj.hostname;
        pendingUrl = details.url;
    } catch {
        return;
    }

    chrome.storage.local.get(["whitelist", "blacklist"], (result) => {

        const whitelist = result.whitelist || [];
        const blacklist = result.blacklist || [];

        // Nếu domain luôn cho phép → mở luôn
        if (whitelist.includes(pendingDomain)) return;

        // Nếu domain luôn từ chối → chặn luôn
        if (blacklist.includes(pendingDomain)) {
            chrome.tabs.remove(details.tabId);
            return;
        }

        // Nếu chưa có rule → chặn tab và hỏi
        chrome.tabs.remove(details.tabId);

        chrome.windows.create({
            url: chrome.runtime.getURL("popup.html") + "?url=" + encodeURIComponent(pendingUrl),
            type: "normal",
            width: 400,
            height: 280
        });

    });
});

chrome.runtime.onMessage.addListener((msg) => {

    chrome.storage.local.get(["whitelist", "blacklist"], (result) => {

        let whitelist = result.whitelist || [];
        let blacklist = result.blacklist || [];

        if (msg.action === "allow" && pendingUrl) {
            chrome.tabs.create({ url: pendingUrl });
        }

        if (msg.action === "deny_once") {
            // Chỉ chặn lần này, không mở tab, không lưu
        }

        if (msg.action === "always_allow" && pendingDomain) {
            if (!whitelist.includes(pendingDomain)) whitelist.push(pendingDomain);
            blacklist = blacklist.filter(d => d !== pendingDomain);
            chrome.storage.local.set({ whitelist, blacklist });
            chrome.tabs.create({ url: pendingUrl });
        }

        if (msg.action === "always_deny" && pendingDomain) {
            if (!blacklist.includes(pendingDomain)) blacklist.push(pendingDomain);
            whitelist = whitelist.filter(d => d !== pendingDomain);
            chrome.storage.local.set({ whitelist, blacklist });
        }

        pendingUrl = null;
        pendingDomain = null;

    });

});