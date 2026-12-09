# Portfolio

A simple static site, no server. All content (projects, tabs, texts, email, Instagram) lives in `content.js`. The site is English only.

- Add a project: copy one block inside `projects` and change it.
- Tabs: the `categories` list, shown in that order. A tab with no projects shows "Coming soon".
- Video: upload to YouTube (Unlisted is enough) and put only the ID in `youtube`.
- Cover: put it in `assets/covers/` (best 4:5, e.g. 1200x1500). If empty, the YouTube cover is used.
- Header photo: `assets/img/avatar.jpg` (square), path set in `photo`.

Run locally: `python3 -m http.server -d portfolio` and open `localhost:8000`.
