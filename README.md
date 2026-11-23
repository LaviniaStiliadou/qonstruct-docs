<p align="center">
  <img src="https://raw.githubusercontent.com/LaviniaStiliadou/qonstruct-docs/main/images/logo.png" alt="Qonstruct logo" width="160">
</p>

<h3 align="center">Qonstruct Docs</h3>

<p align="center">
  Documentation for Qonstruct, a low-code environment for modeling and executing quantum applications.
  <br>
  <a href="https://laviniastiliadou.github.io/qonstruct-docs/"><strong>Read the docs »</strong></a>
  <br>
  <br>
  <a href="https://github.com/LEQO-Framework/low-code-modeler">Qonstruct modeler</a>
  ·
  <a href="https://github.com/LEQO-Framework/low-code-modeler/issues">Issues</a>
  ·
  <a href="https://github.com/LEQO-Framework/low-code-modeler/discussions">Discussions</a>
</p>


## About

This repository contains the source of the Qonstruct documentation website. The site is built with [Astro](https://astro.build/) and deployed to GitHub Pages on every push to `main` (see [`.github/workflows/main.yml`](.github/workflows/main.yml)).

The source code of the modeler itself lives in [LEQO-Framework/low-code-modeler](https://github.com/LEQO-Framework/low-code-modeler).


## Repository structure

```text
├── config.yml        # Site configuration (title, base URL, docs version, …)
├── images/           # Screenshots and images referenced by the docs and examples
├── slides/           # Conference slides linked from the blog page
├── examples.zip      # Downloadable example models
└── site/
    ├── data/         # Sidebar navigation and examples overview
    ├── src/
    │   ├── content/  # Documentation pages (MDX)
    │   ├── components/, layouts/, pages/, libs/, scss/, assets/
    └── static/       # Static files copied as-is into the build
```


## Local development

Requires [Node.js](https://nodejs.org/) (see `.nvmrc`).

```bash
npm install
npm start           # dev server on http://localhost:9001
npm run docs-build  # production build into ./_site
```

New documentation pages go into `site/src/content/docs/<section>/` and have to be added to `site/data/sidebar.yml` to appear in the navigation.


## Credits

This documentation website is based on the documentation site of [Bootstrap](https://github.com/twbs/bootstrap) by The Bootstrap Authors, and uses the [Bootstrap](https://getbootstrap.com/) framework for its styles and components. Many thanks to the Bootstrap team and contributors.


## Copyright and license

Code released under the [MIT License](LICENSE). Docs released under [Creative Commons](https://creativecommons.org/licenses/by/3.0/). Slides are subject to the terms in [`slides/LICENSESlides`](slides/LICENSESlides).

Parts of this site are derived from the Bootstrap documentation, Copyright 2011-2026 The Bootstrap Authors, released under the [MIT License](https://github.com/twbs/bootstrap/blob/main/LICENSE) (code) and [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) (docs).
