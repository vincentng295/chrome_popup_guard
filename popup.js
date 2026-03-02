document.addEventListener("DOMContentLoaded", () => {

  function getUrlFromQuery() {
      const params = new URLSearchParams(window.location.search);
      return params.get("url");
  }

  function truncateUrl(url, maxLength = 80) {
      if (!url) return "";

      if (url.length <= maxLength) {
          return url;
      }

      return url.substring(0, maxLength) + "...";
  }

  detectLanguage((lang) => {

    // Set title + buttons
    document.getElementById("title").innerText = t(lang, "title");
    document.getElementById("url_display").innerText = truncateUrl(getUrlFromQuery());
    document.getElementById("allow").innerText = t(lang, "allow");
    document.getElementById("deny_once").innerText = t(lang, "deny_once");
    document.getElementById("always_allow").innerText = t(lang, "always_allow");
    document.getElementById("always_deny").innerText = t(lang, "always_deny");

  });

  // Button actions
  document.getElementById("allow").onclick = () => {
    chrome.runtime.sendMessage({ action: "allow" });
    window.close();
  };

  document.getElementById("deny_once").onclick = () => {
    chrome.runtime.sendMessage({ action: "deny_once" });
    window.close();
  };

  document.getElementById("always_allow").onclick = () => {
    chrome.runtime.sendMessage({ action: "always_allow" });
    window.close();
  };

  document.getElementById("always_deny").onclick = () => {
    chrome.runtime.sendMessage({ action: "always_deny" });
    window.close();
  };

});