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