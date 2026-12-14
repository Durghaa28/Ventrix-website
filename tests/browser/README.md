# Browser tests (optional)

These scripts open the built website in a real Chromium browser and check layout and behaviour.

1. In the project root: `npm run build` then `npm run preview` (keeps the site running on http://localhost:4173).
2. In a second terminal: `cd tests/browser && npm install`
3. Run: `npm run test:responsive`, `npm run test:interact` or `npm run test:links`.

On your own computer you can use Google Chrome instead of the bundled browser:
set `CHROME_PATH` to the Chrome program (for example `"C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"` on Windows)
before running the script. Screenshots are saved to `docs/screenshots/`.
