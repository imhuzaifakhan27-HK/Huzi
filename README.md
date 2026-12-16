# HK SOFTWARE
## Run in GitHub Codespaces
1. Create a new public repository (for example HK-Software) and upload the contents of this folder, so index.html is at the top level.
2. Code > Codespaces > Create codespace.
3. In the terminal: `python3 -m http.server 8000`, then open the forwarded port.
## Publish with GitHub Pages
Settings > Pages > Deploy from a branch > main, /(root) > Save.
## Make it yours
- Photo: replace assets/profile.svg (or change the src in profile.html).
- Files: copy into pictures/, videos/, songs/ or pdfs/, then add an entry in js/data.js.
- Contact form: create a free form at formspree.io and paste its URL into CONTACT_ENDPOINT in js/data.js.
- Real accounts: connect a service such as Firebase Authentication. The current login is a demo.
- Only publish media you have the right to share.
- Photo and logo for all visitors: add your picture as assets/me.jpg. "Change photo" on the Profile page only changes your own browser.
