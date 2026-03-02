function render() {
    chrome.storage.local.get(["whitelist", "blacklist"], (result) => {

        const whitelist = result.whitelist || [];
        const blacklist = result.blacklist || [];

        const wList = document.getElementById("whitelist");
        const bList = document.getElementById("blacklist");

        wList.innerHTML = "";
        bList.innerHTML = "";

        whitelist.forEach(domain => {
            const li = document.createElement("li");
            li.textContent = domain;

            const btn = document.createElement("button");
            btn.textContent = "Xóa";
            btn.onclick = () => removeDomain(domain, "whitelist");

            li.appendChild(btn);
            wList.appendChild(li);
        });

        blacklist.forEach(domain => {
            const li = document.createElement("li");
            li.textContent = domain;

            const btn = document.createElement("button");
            btn.textContent = "Xóa";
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

render();