# Vishal Singoju — Developer Portfolio

Personal developer portfolio for Vishal Singoju built exclusively with **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6+)**—no frameworks, no build tools, and no Node.js dependencies.

- **GitHub:** https://github.com/VishalSingoju
- **GitHub Pages URL:** https://vishalsingoju.github.io/singoju/
- **Custom Domain:** https://singoju.is-a.dev/

## File Structure

```text
singoju/
├── index.html
├── CNAME
├── README.md
├── assets/
│   ├── images/
│   │   └── og-card.png
│   ├── icons/
│   └── favicon/
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── animations.css
└── js/
    ├── main.js
    ├── projects.js
    └── github.js
```

## Local Preview

Open `index.html` directly in any browser, or serve the directory with a static server. All assets use relative `./` paths so the site works identically over `file://`, `/singoju/`, and a root custom domain.

## GitHub Pages & Custom Domain Deployment

1. Push the repository contents to the `main` branch of `VishalSingoju/singoju`.
2. In GitHub repository **Settings → Pages**, set **Source** to **Deploy from a branch**, select `main` and `/ (root)`, and save.
3. The site becomes live at `https://vishalsingoju.github.io/singoju/`.
4. Keep the included `CNAME` file (`singoju.is-a.dev`) at the repository root.
5. In your `is-a.dev` DNS configuration (`domains/singoju.json` in `is-a.dev/register`), point `CNAME` to `vishalsingoju.github.io`, then enable **Enforce HTTPS** in GitHub Pages settings once DNS propagates.
