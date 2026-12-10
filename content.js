// Blackboard Ultra is a single-page app: the page changes without reloading, so we use a MutationObserver.
const BTN_ID = "bb-dl-ext-button";

function findFrame() {
  return document.querySelector('iframe[src*="bbcswebdav"]');
}

// The URL has no file name (.../xid-123_1), so we read it from the page title
function pageFileName() {
  const h = document.querySelector("h1.panel-title");
  const t = h && h.innerText.trim();
  if (t && /\.[A-Za-z0-9]{2,5}$/.test(t)) return t;
  const last = document.querySelector(".MuiBreadcrumbs-li:last-child");
  const b = last && last.innerText.trim();
  return b || "";
}

function removeButton() {
  const old = document.getElementById(BTN_ID);
  if (old) old.remove();
}

function addButton(frame) {
  if (document.getElementById(BTN_ID)) return;
  const btn = document.createElement("button");
  btn.id = BTN_ID;
  btn.textContent = "⬇ Download";
  Object.assign(btn.style, {
    position: "fixed",
    top: "70px",
    right: "24px",
    zIndex: "2147483647",
    padding: "10px 18px",
    font: "600 14px system-ui, sans-serif",
    color: "#fff",
    background: "#1a73e8",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    boxShadow: "0 2px 8px rgba(0,0,0,.3)"
  });
  btn.addEventListener("click", () => {
    const current = findFrame() || frame;
    const full = new URL(current.src);
    chrome.runtime.sendMessage(
      {
        type: "download",
        // Try the URL without the query string first; fall back to the full src
        primary: full.origin + full.pathname,
        fallback: full.href,
        filename: pageFileName()
      },
      (res) => {
        btn.textContent = res && res.ok ? "✔ Downloading" : res && res.canceled ? "⬇ Download" : "✖ Failed";
        setTimeout(() => (btn.textContent = "⬇ Download"), 2500);
      }
    );
  });
  document.body.appendChild(btn);
}

function sync() {
  const frame = findFrame();
  if (frame) addButton(frame);
  else removeButton();
}

new MutationObserver(sync).observe(document.documentElement, {
  childList: true,
  subtree: true,
  attributes: true,
  attributeFilter: ["src"]
});
sync();
