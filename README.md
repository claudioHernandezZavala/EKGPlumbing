# EKG Plumbing & Heating

React + Vite site for EKG Plumbing & Heating (Ozone Park, NY).

## Development

```bash
npm install
npm run dev
```

## Deploy to GitHub Pages

1. Push this project to [EKGPlumbing](https://github.com/claudioHernandezZavala/EKGPlumbing).
2. In the repo on GitHub: **Settings → Pages → Build and deployment → Source**: choose **Deploy from a branch**, branch **gh-pages**, folder **/ (root)**.
3. From your machine:

```bash
npm run deploy
```

Live site: https://claudioHernandezZavala.github.io/EKGPlumbing/

## Images

Gallery and hero images are configured in `.env` using `VITE_*` variables so they are baked into the build for GitHub Pages. To use local images instead, place files in `public/images/` and set URLs like:

```
VITE_GALLERY_1=/EKGPlumbing/images/photo1.jpg
```

Or reference them in code with `` `${import.meta.env.BASE_URL}images/photo1.jpg` ``.
