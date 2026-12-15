# Windows 98 Portfolio

My personal portfolio, built as a working Windows 98 desktop in the browser.

**Live:** https://huzaifaharis.netlify.app

![Profile and Hidayah.exe running inside the desktop](docs/screenshots/01-profile-and-hidayah.png)

| | |
|---|---|
| ![My Projects and the Hidayah README](docs/screenshots/02-projects-readme.png) | ![Internet Explorer and Resume.txt](docs/screenshots/03-internet-explorer-resume.png) |
| ![MS-DOS Prompt and the skills tree](docs/screenshots/04-ms-dos-skills.png) | ![Start menu and Find](docs/screenshots/05-start-menu-find.png) |

On a phone, every window opens full-screen:

![The portfolio on a phone](docs/screenshots/06-on-a-phone.png)

A 40-second walkthrough is in [docs/screenshots/walkthrough.mp4](docs/screenshots/walkthrough.mp4).

A 3-second boot (any key skips it, and a refresh goes straight to the desktop), draggable windows, a Start menu, and small apps:

- **My Computer** – who I am, at a glance
- **My Projects** – `Hidayah` (README.txt + Hidayah.exe), `Findustad` (README.txt, app coming), `Data Science`, and links to GitHub
- **Hidayah.exe** – my final year project, [Hidayah](https://github.com/sourceHarris/hidayah), running for real inside a Windows 98-style phone (guest demo: the AI chat needs its server, which isn't hosted here)
- **Resume.txt** – my resume in Notepad
- **Internet Explorer** – a small offline web at `harris.home`: about, projects, skills, data science, FilmHex, a guestbook and hit counter, plus a search engine at `seek.home`
- **MS-DOS Prompt** – a real little shell over the same files: `dir`, `cd`, `type`, `start`, `whoami`, `skills`, `sysinfo`, `git log`… (`help` lists them; Tab completes, arrows recall)
- **Start menu** – Run…, Find, Help, Display Properties (wallpapers + screensaver), Log Off and Shut Down/Restart
- **Winamp** – three original chiptunes, synthesised live with Web Audio
- **System Properties** – skills shown as a Device Manager tree
- **FilmHex**, **Paint**, a tip-giving paperclip assistant (click it for more tips), a starfield screensaver, and a Blue Screen of Death

All text lives in `src/data/content.js`, and the file system in `src/data/fs.js`. Edit those to update the site.

## Stack

React 19, Vite, [98.css](https://github.com/jdan/98.css), react-draggable, react-resizable.

## Run locally

```bash
npm ci
npm run dev
```

Other scripts: `npm run build`, `npm run preview`, `npm run lint`.

## Updating the Hidayah demo

`public/apps/hidayah` is a web build of Hidayah in demo mode. To rebuild it from a Hidayah checkout:

```bash
scripts/build-hidayah-demo.sh /path/to/hidayah
```

The site must be served from the domain root, because the demo lives at `/apps/hidayah/`.

## Credits

Windows 98 is a trademark of Microsoft. This is a fan-made, non-commercial tribute.
Icons from [win98icons.alexmeub.com](https://win98icons.alexmeub.com).
Styling by [98.css](https://github.com/jdan/98.css).
