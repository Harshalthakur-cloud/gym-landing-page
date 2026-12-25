# YourGym

A responsive, single-page gym website built with React. Visitors can explore training programs, browse a photo gallery and choose between two fictional branches to preview the enquiry flow.

**Unofficial portfolio demo.** All locations, phone placeholders and ratings are fictional. Photos are illustrative. Buttons never dial, send messages or open maps.

![Desktop preview of the dark YourGym homepage with the Train Strong, Stay Consistent headline and red membership button](./docs/desktop.jpg)

[Mobile preview](./docs/mobile.jpg) · [Run locally](#run-locally) · [Design guide](#design-guide) · [Customize the site](#customize-the-site) · [Commands](#commands) · [Troubleshooting](#troubleshooting)

## Run locally

You don’t need a hosting account, database, API key or environment file. You’ll need internet access for the initial download and package installation.

### 1. Install Node.js

This project was built with **Node.js 24 and npm 11**. [Download Node.js](https://nodejs.org/en/download) and install it with npm included. Node runs the development tools; npm installs the packages they need.

On Windows, press **Windows + R**, type **cmd**, then press **Enter**. Run these commands one at a time:

```cmd
node -v
npm -v
```

Both should print a version number. If they don’t, reopen Command Prompt after installation.

### 2. Open the project folder

**Already have the project?** Skip the download. Open the folder containing [package.json](./package.json) in File Explorer, click the address bar, type **cmd** and press **Enter**. This opens Command Prompt in the right folder, even if the path contains spaces.

**Downloading from GitHub?** Choose one method:

- **Without Git:** Select **Code → Download ZIP**, extract the ZIP, then open the extracted folder containing `package.json` using the steps above.
- **With [Git](https://git-scm.com/downloads):** Copy the repository’s HTTPS URL from **Code → HTTPS**. Replace `REPOSITORY_URL` below with that URL. The last word names the new local folder.

```cmd
git clone REPOSITORY_URL yourgym
cd yourgym
```

On macOS or Linux, open Terminal in the project folder. The npm commands below are the same.

### 3. Start the website

**First run** in a fresh copy:

```cmd
npm ci
npm run dev
```

Wait for the first command to finish before running the second. `npm ci` installs the exact dependency versions recorded in [package-lock.json](./package-lock.json). It replaces any existing local dependency installation, not your source files.

**Everyday use:** If you already installed the packages, just run:

```cmd
npm run dev
```

Open the **Local** URL printed by Vite, usually **http://localhost:5173/**. If Vite picks a different port, use the URL it prints. Keep the terminal open. Saving a source file updates the browser automatically.

**To stop:** Press **Ctrl + C** in the terminal. If Windows asks whether to terminate the batch job, type **Y** and press **Enter**.

## Frontend overview

| Tool | What it does here |
| --- | --- |
| React 19 + JavaScript (JSX) | Builds the page from components and handles menu, ticker and review controls. |
| Vite 8 | Runs the local server and builds the static site. |
| Tailwind CSS 4 + custom CSS | Handles layout, responsive spacing, colors and animations. |
| Lucide React | Supplies icons for navigation, location, calls and arrows. |
| Fontsource | Bundles the fonts locally so visitors don’t need a font service. |
| ESLint + Playwright | Checks the code and tests the site in Chrome. |

### Page walkthrough

1. **Navigation** — sticky header with section links and a collapsible mobile menu.
2. **Hero** — “Join YourGym” jumps to the branches; “Explore Gym” jumps to the gallery.
3. **Ticker** — scrolling training keywords with a pause button.
4. **Ratings** · sample figures only. The optional carousel labels every entry as a sample testimonial.
5. **About** — a photo and short introduction.
6. **Programs** — strength training, cardio & conditioning and personal coaching.
7. **Gallery** — asymmetric grid of demonstration photos.
8. **Branches** · call, directions and WhatsApp buttons display local feedback only.
9. **Footer** — final membership link, navigation, locations and back-to-top link.

The site uses normal page anchors rather than a router. There is no form submission, booking system, payment flow or backend.

## Design guide

The design uses large condensed headings, dark full-width sections, close-cropped photography and red action buttons. Start with the `@theme` block in [index.css](./src/styles/index.css).

| Color | Hex | CSS variable or use |
| --- | --- | --- |
| Ink | `#101010` | `--color-ink` · page background |
| Charcoal | `#202124` | `--color-panel` · About and footer backgrounds |
| Brand red | `#C81E2B` | `--color-brand` · buttons, ticker and heading punctuation |
| Light gray | `#E5E7EB` | `--color-copy` · paragraph text |
| White | `#FFFFFF` | Headings, button labels and focus outlines |
| Deep red | `#AA1521` | Button hover |
| Coral | `#FF7079` | Link and control hover |

**Typography:** Barlow Condensed, weight 700, is used for the wordmark, headings, rating figures and ticker. Manrope Variable is used for body copy, links and buttons. Font imports live in [main.jsx](./src/main.jsx); the matching CSS variables are `--font-display` and `--font-sans`.

**Layout and motion:** The content wrapper grows to 1,480 px. Below 768 px, navigation collapses and branch details stack. CSS handles the ticker and hover effects. Intersection Observer triggers section entrances. The system’s reduced-motion setting disables the animations and smooth scrolling.

## Customize the site

| What you want to change | Where to edit |
| --- | --- |
| Section order and scroll reveals | [App.jsx](./src/App.jsx) |
| Navigation labels, branches, ratings, programs, gallery and sample reviews | [site.js](./src/config/site.js) |
| Header and mobile menu | [Navbar.jsx](./src/components/layout/Navbar.jsx) |
| Headline, introduction and ticker | [Hero.jsx](./src/components/sections/Hero.jsx) |
| Ratings and review controls | [Reviews.jsx](./src/components/sections/Reviews.jsx) |
| About, programs, gallery and image descriptions | [Training.jsx](./src/components/sections/Training.jsx) |
| Demo contact controls | [Branches.jsx](./src/components/sections/Branches.jsx) |
| Footer and disclosure | [Footer.jsx](./src/components/layout/Footer.jsx) |
| Wordmark, shared membership button and photo component | [Shared.jsx](./src/components/ui/Shared.jsx) |
| Logo mark and browser icon | [yourgym.svg](./public/yourgym.svg) |
| Browser title, description, sharing metadata and noindex | [index.html](./index.html) |

### Try your first edit

With the dev server running, open [Hero.jsx](./src/components/sections/Hero.jsx). Find `Train strong.`, change it to `Train with purpose.` and save. Check the new line length on mobile. Undo and save again to restore the original.

To try another accent color, change `--color-brand` in the stylesheet. The logo SVG, hover shades and some backgrounds use separate color values, so check those too. Keep text readable against the new background.

### Update the business details

Open [site.js](./src/config/site.js). Each item inside `branches` represents one location. Edit the existing values, keeping quotation marks and commas intact.

- `gym`: brand and city. Update static metadata in index.html when renaming.
- `branches`: name, location, display-only phone, rating and count. Use fictional details only.
- `reviews`: empty by default. Each demo entry needs `quote` and `author`.
- `navigation`: labels become lowercase section IDs. If you rename a link, update its destination ID and any buttons pointing to it.

Keep the unofficial disclosure and `noindex` for this concept. **A public repository exposes its source files, even when the page says noindex.** Never add secrets or private contact information.

### Replace the photos

Use images you have permission to share. The easiest swap is to replace a file in [public/images](./public/images/) with a compressed WebP using the same filename. Convert the image to WebP rather than just renaming the extension.

| Files | Placement |
| --- | --- |
| `0.webp` | Wide hero; leave dark space on the left for the headline |
| `1.webp` | About |
| `2.webp` – `4.webp` | Programs, in display order |
| `5.webp` – `8.webp` | Gallery; the first is the featured image |
| `9.webp` | Unused alternate |

Update the image descriptions in the corresponding component. Program entries use the format `[title, description, imageNumber]`. Gallery entries are image numbers. If you change the numbering, also update the matching alt-text lookup in [Training.jsx](./src/components/sections/Training.jsx). Check both phone and desktop crops.

## Commands

Run these from the folder containing [package.json](./package.json). Use a second terminal for checks if the dev server is running.

| Command | When to use it |
| --- | --- |
| `npm ci` | First setup, or after the lockfile changes |
| `npm run dev` | Work on the site with automatic refresh |
| `npm run lint` | Check JavaScript and JSX for common mistakes |
| `npm run build` | Generate an optimized static copy in `dist/` |
| `npm run preview` | Serve the last build locally, usually at http://localhost:4173/ |
| `npm run test:e2e` | Run the browser checks against the built site |
| `npm audit` | Check packages for known security advisories |

### Rehearse a pitch

```cmd
npm run build
npm run preview
```

Open the printed URL. Unlike the dev server, preview shows the **last build**. Rebuild after edits. Neither command publishes the website.

### Run the checks

Install Google Chrome first. Stop any unrelated server on port 4173 because the tests can reuse a running server there.

```cmd
npm run lint
npm run build
npm run test:e2e
npm audit
```

The [browser tests](./tests/landing.spec.js) cover widths of 320, 375, 768, 1024, 1440 and 1920 px. They check horizontal overflow, anchor navigation, mobile keyboard controls, demo contact controls, image decoding, console errors and ticker pause. They do not dial numbers or verify real-world business details.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| `node` or `npm` is not recognized | Install Node.js with npm, then close and reopen the terminal. |
| PowerShell says scripts are disabled | Open Command Prompt instead, or use `npm.cmd run dev` in PowerShell. |
| npm cannot find `package.json` | Run `dir` in CMD. If the file isn’t listed, open the correct folder. ZIP downloads can contain an extra nested folder. |
| A folder path contains spaces | In CMD, use quotes: `cd /d "C:\My Projects\yourgym"`. Replace the example path with your own. |
| `vite` is not recognized | Run `npm ci` in the project folder, then `npm run dev`. |
| Browser says connection refused | Start the server again, leave the terminal open and use its exact Local URL. |
| Preview is blank or outdated | Don’t double-click the HTML file. Run `npm run build`, then `npm run preview`. |
| Browser tests cannot launch Chrome | Install Google Chrome and retry after building the project. |

## Repository notes

Keep the source, [public assets](./public/), [preview screenshots](./docs/), tests, configuration and both npm package files together. [The ignore rules](./.gitignore) exclude installed packages, generated builds, test output and local environment files. The screenshots above are saved copies, not live previews.

<details>
<summary>Photography credits · original Unsplash image links</summary>

- [0.webp](https://images.unsplash.com/photo-1517836357463-d25dfeac3438)
- [1.webp](https://images.unsplash.com/photo-1534438327276-14e5300c3a48)
- [2.webp](https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e)
- [3.webp](https://images.unsplash.com/photo-1538805060514-97d9cc17730c)
- [4.webp](https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b)
- [5.webp](https://images.unsplash.com/photo-1571902943202-507ec2618e8f)
- [6.webp](https://images.unsplash.com/photo-1534367507873-d2d7e24c797f)
- [7.webp](https://images.unsplash.com/photo-1517963879433-6ad2b056d712)
- [8.webp](https://images.unsplash.com/photo-1518611012118-696072aa579a)
- [9.webp](https://images.unsplash.com/photo-1583454110551-21f2fa2afe61)

</details>
