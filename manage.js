document.addEventListener("DOMContentLoaded", () => {

    render();

    detectLanguage((lang) => {
        document.getElementById("lang_label").innerText = t(lang, "language");
        document.getElementById("whitelist_title").innerText = t(lang, "whitelist");
        document.getElementById("blacklist_title").innerText = t(lang, "blacklist");
        document.getElementById("language_select").value = lang;
    });

    document.getElementById("language_select").addEventListener("change", (e) => {
        setLanguage(e.target.value);
        location.reload();
    });

});

function render() {
    chrome.storage.local.get(["whitelist", "blacklist"], (result) => {

        const whitelist = result.whitelist || [];
        const blacklist = result.blacklist || [];

        const wList = document.getElementById("whitelist");
        const bList = document.getElementById("blacklist");

        if (!wList || !bList) return; // tránh crash

        wList.innerHTML = "";
        bList.innerHTML = "";

        whitelist.forEach(domain => {
            const li = document.createElement("li");
            li.textContent = domain;

            const btn = document.createElement("span");
            btn.className = "remove-btn";
            btn.textContent = "×";
            btn.onclick = () => removeDomain(domain, "whitelist");

            li.appendChild(btn);
            wList.appendChild(li);
        });

        blacklist.forEach(domain => {
            const li = document.createElement("li");
            li.textContent = domain;

            const btn = document.createElement("span");
            btn.className = "remove-btn";
            btn.textContent = "×";
            btn.onclick = () => removeDomain(domain, "blacklist");

            li.appendChild(btn);
            bList.appendChild(li);
        });

    });
}

function removeDomain(domain, listName) {
    chrome.storage.local.get([listName], (result) => {

        let list = result[listName] || [];
        list = list.filter(d => d !== domain);

        chrome.storage.local.set({ [listName]: list }, render);

    });
}