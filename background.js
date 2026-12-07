function fileNameFrom(url) {
  const last = new URL(url).pathname.split("/").pop() || "file";
  let name;
  try {
    name = decodeURIComponent(last);
  } catch {
    name = last;
  }
  // Characters not allowed in Windows file names
  return name.replace(/[<>:"/\\|?*\x00-\x1f]/g, "_");
}

function tryDownload(url, name) {
  return new Promise((resolve) => {
    chrome.downloads.download(
      { url, filename: name || fileNameFrom(url), conflictAction: "uniquify" },
      (id) => {
        if (chrome.runtime.lastError || id === undefined) return resolve(false);
        // If the server refuses (e.g. 403), the download becomes "interrupted"
        const listener = (delta) => {
          if (delta.id !== id || !delta.state) return;
          if (delta.state.current === "complete") {
            chrome.downloads.onChanged.removeListener(listener);
            resolve(true);
          } else if (delta.state.current === "interrupted") {
            chrome.downloads.onChanged.removeListener(listener);
            resolve(false);
          }
        };
        chrome.downloads.onChanged.addListener(listener);
      }
    );
  });
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type !== "download") return;
  // Only accept bbcswebdav URLs on the same site as the page that sent the message
  const pageOrigin = sender.url ? new URL(sender.url).origin : "";
  const ok = (u) => {
    try {
      const x = new URL(u);
      return x.origin === pageOrigin && x.protocol === "https:" && x.pathname.includes("/bbcswebdav/");
    } catch {
      return false;
    }
  };
  if (!ok(msg.primary) || !ok(msg.fallback)) return sendResponse({ ok: false });
  const name = msg.filename ? fileNameFrom("https://x/" + encodeURIComponent(msg.filename)) : "";
  (async () => {
    let good = await tryDownload(msg.primary, name);
    if (!good && msg.fallback !== msg.primary) good = await tryDownload(msg.fallback, name);
    sendResponse({ ok: good });
  })();
  return true; // async response
});
