# portfolio-terminal

The portfolio of Juan Pablo Moreno Martín, technical lead and full-stack engineer in Miami.

[![The name, title and tagline next to a telephone handset, on the teal and amber of the site](public/og.png)](https://jpmmartin.github.io/portfolio-terminal/)

It comes in two versions with the same content, each in English and Spanish:

| Version                                                      | What it is                                                                                                                                       |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Terminal](https://jpmmartin.github.io/portfolio-terminal/)  | It works like a phone menu: press a key on the dial pad, or type a command                                                                       |
| [Page](https://jpmmartin.github.io/portfolio-terminal/en/)   | A normal page with everything on it. Printed or saved as PDF, it is a résumé of two sheets, with the leadership section as one row of the skills |
| [Página](https://jpmmartin.github.io/portfolio-terminal/es/) | The same page in Spanish                                                                                                                         |

## Using the terminal

| Key | Command                     | In Spanish                | What it does                                 |
| --- | --------------------------- | ------------------------- | -------------------------------------------- |
| `1` | `about`                     | `perfil`                  | Who I am and what I do                       |
| `2` | `experience`                | `experiencia`             | Where I’ve worked since 2017                 |
| `3` | `leadership`                | `liderazgo`               | How I lead a team                            |
| `4` | `projects`                  | `proyectos`               | My public code on GitHub                     |
| `5` | `skills`                    | `habilidades`             | What I build with                            |
| `6` | `education`                 | `educación`               | Degree and languages                         |
| `7` | `resume`                    | `currículum`              | Opens the normal page                        |
| `8` | `theme`, `theme light`      | `tema`, `tema claro`      | Light or dark                                |
| `9` | `language`, `español`, `es` | `idioma`, `english`, `en` | Changes the language of everything on screen |
| `*` | `menu`, `help`              | `menú`, `ayuda`           | The list of commands                         |
| `0` | `contact`                   | `contacto`                | Email, phone, LinkedIn and GitHub            |
| `#` | `clear`                     | `limpiar`                 | Clears the screen                            |

Jobs and projects have an extension, as in an office: `201` to `208` and `401` to `404`. Dialing it, or typing its name, such as `zonitel`, opens that one alone.

It starts in English. A command in Spanish is answered in Spanish, and the choice is remembered. `Tab` completes a word, `↑` and `↓` recall earlier lines, and `Ctrl` + `L` clears the screen.

## Changing the content

Everything the site says about me is in [`src/content`](src/content), and both the terminal and the page read it from there:

- [`profile.ts`](src/content/profile.ts): name, title, introduction, leadership, education and contact details
- [`experience.ts`](src/content/experience.ts): jobs, in the order they are shown
- [`projects.ts`](src/content/projects.ts) and [`skills.ts`](src/content/skills.ts), which also has the row that sums up the leadership on paper
- [`ui.ts`](src/content/ui.ts): the words of the interface
- [`site.ts`](src/content/site.ts): the public address, to change if the site moves to its own domain, and the descriptions for search engines

Every text is written as `{ en: '…', es: '…' }`. Leaving one of the two out does not compile. What goes between `**` stands out, and a test checks that both languages give the same figures and highlight the same number of phrases.

Some facts are in more than one text, such as the title, the city, the tagline and the number of tenants. No test warns about one left behind, so search `src` for the old one.

The contact card that visitors can save on their phone is written from the same content. The pictures shown when the site is shared, [`og.png`](public/og.png) and [`og-es.png`](public/og-es.png), are not: they have the name, the title and the tagline drawn on them. If any of those change, [`share-pictures.mjs`](build/share-pictures.mjs) draws them again, with a browser that has to be installed first:

```bash
npm install --no-save playwright
npx playwright install chromium
node build/share-pictures.mjs
```

The commands of the terminal are listed in [`commands.ts`](src/terminal/commands.ts), and what each one prints is in [`screens.tsx`](src/terminal/screens.tsx).

## Running it

It needs Node.js 22.22.2 or later.

```bash
npm ci
npm run dev
```

`npm run check` runs what CI runs: format, lint, types, tests and build. The result is a static site in `dist/` that works from any folder of any host.

The site is written to HTML at build time ([`build/prerender.ts`](build/prerender.ts)), so it can be read, indexed and printed without JavaScript.

## Publishing it

Every push to `main` is checked and published to GitHub Pages by [`deploy.yml`](.github/workflows/deploy.yml). The first time it needs two things: `main` as the default branch (**Settings → General**), the only one that GitHub lets publish, and **GitHub Actions** as the source (**Settings → Pages**). A run from before that fails in its `deploy` job: start another in **Actions → Check and deploy → Run workflow**.

## Credits

The idea of a portfolio in a terminal comes from [terminal-portfolio](https://github.com/joselove2code/terminal-portfolio), by José Ignacio Cruz Moreira. None of its code is used here.

The typefaces are [Barlow](https://github.com/jpt/barlow) and [Overpass Mono](https://github.com/RedHatOfficial/Overpass), both under the [SIL Open Font License](public/OFL.txt). The handset comes from [Feather](https://github.com/feathericons/feather), its waves from [Lucide](https://github.com/lucide-icons/lucide) and the GitHub mark from [Octicons](https://github.com/primer/octicons), under [their own licenses](public/icons-licenses.txt).
