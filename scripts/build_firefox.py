"""Build the Firefox package from the Chrome sources: python scripts/build_firefox.py"""
import json
import pathlib
import zipfile

root = pathlib.Path(__file__).resolve().parent.parent
manifest = json.loads((root / "manifest.json").read_text(encoding="utf-8"))

# Firefox uses background scripts instead of a service worker
manifest["background"] = {"scripts": ["background.js"]}
manifest["browser_specific_settings"] = {
    "gecko": {
        "id": "file-downloader-blackboard-ultra@tunjaymikayilzade",
        "strict_min_version": "140.0",
        "data_collection_permissions": {"required": ["none"]},
    }
}

out = root / "store" / f"firefox-v{manifest['version']}.zip"
out.parent.mkdir(exist_ok=True)
files = ["content.js", "background.js", "LICENSE", "PRIVACY.md",
         "icons/icon16.png", "icons/icon48.png", "icons/icon128.png"]
with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
    z.writestr("manifest.json", json.dumps(manifest, indent=2))
    for name in files:
        z.write(root / name, name)
print(out)
