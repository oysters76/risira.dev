# risira.dev

> The corner of the internet where Risira Nissanka writes about Rust, Python, and math until the borrow checker finally goes home for the night.

A [Hugo](https://gohugo.io) site wearing the [HugoTeX](https://github.com/kaisugi/HugoTeX) theme like a tuxedo at a beach party.

## Run it locally

You'll need [Hugo](https://gohugo.io/installation/). The deploy pipeline pins `0.170.1`, because "works on my machine" is not a build strategy.

```sh
git clone --recurse-submodules git@github.com:oysters76/risira.dev.git
cd risira.dev
hugo server -D
```

Then squint at <http://localhost:1313>. Changes hot-reload faster than you can say "segfault".

## Build

```sh
hugo --minify
```

Out comes `public/`, fully baked and minified. It's a build artifact, not a lifestyle — gitignored, as nature intended.

## Deploy

Push to `main` and [`.github/workflows/hugo.yaml`](.github/workflows/hugo.yaml) springs into action, builds the thing, and flings it onto GitHub Pages at <https://risira.dev/>. No manual steps. No ritual sacrifice. Mostly.

## Fine print

All opinions are free-range. Side effects may include: an urge to rewrite everything in Rust, and a sudden distrust of garbage collectors.
