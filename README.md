# risira.dev

Personal site and blog of **Risira Nissanka** — Rust, Python, math, and streaming. Built with [Hugo](https://gohugo.io) using the [HugoTeX](https://github.com/kaisugi/HugoTeX) theme.

## Local development

Requires [Hugo](https://gohugo.io/installation/) (the deploy workflow pins `0.170.1`).

```sh
git clone --recurse-submodules git@github.com:oysters76/risira.dev.git
cd risira.dev
hugo server -D
```

Open <http://localhost:1313>.

## Building

```sh
hugo --minify
```

Output lands in `public/`.

## Deploying

Pushing to `main` triggers `.github/workflows/hugo.yaml`, which builds the site and deploys it to GitHub Pages at <https://risira.dev/>.
