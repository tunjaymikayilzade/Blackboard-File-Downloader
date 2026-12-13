# File Downloader for Blackboard Ultra

A browser extension that adds a **Download** button to files (docx, pptx, pdf) in Blackboard Ultra, where the viewer shows no download button.

It works on any Blackboard Ultra site (pages with `/ultra/` in the URL) and is meant only for files in courses you are enrolled in. The extension downloads a file the server already sends to your browser. If the server refuses to provide the file, nothing is downloaded.

![Demo: the Download button added by the extension (illustration with a fictional course)](docs/screenshot.png)

## Installation

### Option 1: Browser store (recommended)
#### Chrome and other Chromium browsers
[**Install from the Chrome Web Store**](https://chromewebstore.google.com/detail/file-downloader-for-black/lfellhjggepjjamijbejfklmoeljpebn)

Chrome may show a "Proceed with caution" notice because the extension is new and not yet widely used. The full source code is in this repository. Click **Continue to install** if you are comfortable with that.

The same listing works in other Chromium browsers such as Brave, Vivaldi, Opera, Opera GX and Yandex Browser (desktop only).

#### Microsoft Edge
[**Install from Microsoft Edge Add-ons**](https://microsoftedge.microsoft.com/addons/detail/dhaailcmdmjnicifphjejlplhfjdlpah)

#### Firefox
[**Install from Firefox Add-ons**](https://addons.mozilla.org/en-US/firefox/addon/blackboard-ultra-downloader/)

Requires Firefox 140 or newer on desktop.

### Option 2: Manual install from GitHub
1. Download the extension ZIP from the [latest release](https://github.com/tunjaymikayilzade/Blackboard-File-Downloader/releases/latest) (under **Assets**) and extract it.
2. Open `chrome://extensions` in Chrome.
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and select the extracted folder.

If a Blackboard page was already open, reload it after installing.

## Usage
Open a file in your course. A blue **⬇ Download** button appears in the top right of the page. Click it and the file is saved to your Downloads folder.

## Troubleshooting

### Edge: a new tab shows "404 - File or directory not found"
Microsoft Edge may try to open Word, PowerPoint and Excel files in the online Office viewer instead of downloading them, and the viewer cannot fetch files from Blackboard.

1. Open `edge://settings/downloads`.
2. Turn off **Open Office files in the browser**.
3. Reload the Blackboard page and click **Download** again.

## How it works
The viewer shows the file inside an `iframe[src*="bbcswebdav"]`. The content script finds this iframe and adds the button. When you click it, the service worker downloads the file with `chrome.downloads`. It tries the URL without the query string first and falls back to the full `src`. The file name is read from the page title, because the URL does not contain it.

## Permissions
- `downloads`: to save the file.
- No site permissions are requested. The content script runs only on `https://*/ultra/*` URLs, and the button appears only when the page has a `bbcswebdav` iframe.

## Privacy
No data is collected or sent anywhere. See [PRIVACY.md](PRIVACY.md).

## Disclaimer
This is an independent project, not affiliated with or endorsed by Blackboard or Anthology.
Use this only for course material you are allowed to access. Respect your instructors' and institution's rules.

## License
MIT, see [LICENSE](LICENSE).
