# CRA navigator (React)

A role-based guide to the EU Cyber Resilience Act (Regulation (EU) 2024/2847). Pick your role and the
whole app reshapes around it: navigation, overview, checklists, tools, dates, fines and even the glossary
only show what applies to that role. A distributor never sees Annex I engineering requirements; a
manufacturer never sees the distributor's pre-sale checks.

Quotes and article references are checked against the official text of the regulation, published on
EUR-Lex: https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng.

## Run it locally

Requires Node.js 20.19+ (tested with Node 24). On Windows, run it inside WSL.

```bash
cd cra-app
npm ci
npm run dev
```

Open http://localhost:5173. Under WSL, a browser on the Windows side reaches it too.

## Build and host

```bash
npm run build
```

This writes a static site to `dist/`. Upload the contents of `dist/` to any static host (GitHub Pages,
Netlify, Azure Static Web Apps, S3, an intranet web server, or a SharePoint/IIS folder).

- Asset paths are relative (`base: './'`), so it works from any sub-folder.
- Routing uses the URL hash (`#/importer/verify`), so no server rewrite rules are needed.
- No backend, no cookies, no analytics. A user's role and ticks are stored in their own browser
  (`localStorage` key `cra-app-v1`) and never leave it.
- Fonts load from Google Fonts; with no network they fall back to system fonts.

`npm run preview` serves the built `dist/` locally to check it before uploading.

## Release to GitHub Pages

Pushing to the `release` branch publishes the site. The workflow
`.github/workflows/release-pages.yml` runs `npm ci` and `npm run build` on GitHub Actions and deploys
`dist/` to GitHub Pages, at `https://<owner>.github.io/cra-app/`. Day-to-day work stays on `master`;
to release, bring `release` up to date with it and push:

```bash
git push origin master:release
```

The Actions tab shows each run; "Run workflow" there re-deploys without a new push.

One-time setup in the GitHub repository:

1. Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. Settings → Environments → `github-pages` → Deployment branches and tags: add `release`. By default
   only the default branch (`master`) may deploy, and the run fails with "not allowed to deploy to
   github-pages due to environment protection rules".

The actions are pinned to full commit SHAs (the version is in the comment beside each). To update one,
look up the new tag's commit, for example
`git ls-remote --tags https://github.com/actions/checkout.git`, and replace both.

## Dependencies: kept deliberately minimal

| Package | Version | Why |
| --- | --- | --- |
| react, react-dom | 19.3.1 | UI |
| vite | 8.3.8 (dev only) | dev server and build; transforms JSX natively, so no plugin |

That is the whole list: 18 packages in the installed tree, all from the React, Vite/Rolldown, PostCSS
and Lightning CSS projects. No router, UI kit, icon set or state library.

Supply-chain safeguards:

- Exact versions pinned in `package.json`, and `package-lock.json` records integrity hashes.
  Use `npm ci` (not `npm install`) so the lock file is followed exactly.
- `.npmrc` sets `ignore-scripts=true`, so no package can run install scripts on your machine.
- The chosen versions were at least five weeks old when pinned, not the newest releases.
- To update later: check the new version's changelog and publish date, change the exact version,
  run `npm install`, and review the `package-lock.json` diff before committing.

Note: keep this project on a local disk, and under WSL on the Linux file system rather than `/mnt/c`.
npm cannot install into cloud-synced folders such as Google Drive (their file systems reject the
writes), and installs and builds across `/mnt/c` are slow. Do not copy `node_modules` between Windows and Linux: the build tools ship
platform-specific binaries, so run `npm ci` on the side you build from.

## How it is organised

```
src/
  App.jsx              shell: header, role-scoped navigation, view switch
  store.js             persisted state (localStorage) and hash routing
  ui.jsx               shared pieces: Page, Checklist, Progress, RefList, date helpers
  styles.css           all styling, light and dark mode
  data/content.js      CRA content shared by several roles (Annex I, technical provisions,
                       role obligations, classes, dates, glossary)
  data/roles.js        which sections each role sees (ROLE_SECTIONS), role finder questions,
                       and role-only content (pre-sale checks, mandate, steward policy, ...)
  views/               one file per section; RoleViews.jsx holds the single-role views
```

To change what a role sees, edit `ROLE_SECTIONS` in `src/data/roles.js`. A URL for a section the role
does not have (for example `#/distributor/requirements`) falls back to that role's overview.

## Links into the regulation

Every reference to an article, paragraph, recital, annex or chapter ("Art 13(8)", "recitals 54–55",
"Annex VII 2(b)", "Chapter IV") is a link that opens the official EUR-Lex HTML of the regulation in a
new tab, scrolled to that place. `src/law.jsx` does this: wrap any text in `<L>{'...'}</L>` and it is
linked automatically.

- Links point to the official ELI page, https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng. Do not
  switch them to the `.../TXT/HTML/?uri=OJ:L_202402847` address: that page re-scrolls after loading
  with a jQuery selector that fails for paragraph ids, so paragraph and recital links land in the
  wrong place on a fresh load (Art 13(3) showed Art 3). The ELI page lands exactly.
- Anchors used: `art_13` (article), `013.008` (Art 13 paragraph 8), `rct_56`, `anx_VII`, `cpt_IV`,
  checked against the live document. Articles without numbered paragraphs (such as Art 3) link to the
  article; points within an annex link to the annex, because EUR-Lex has no finer anchors there.
- References to other laws ("Directive 2014/53/EU Art 3(3)", "NIS2 Art 12(1)") are deliberately left
  unlinked so they never point into the CRA by mistake.

## Source and status

Content is drawn from the text of Regulation (EU) 2024/2847 as published in the Official Journal
(OJ L, 20.11.2024), including its recitals. Annex I requirement text is quoted verbatim; implementation
and evidence notes are engineering interpretation. Commission guidance, delegated and implementing acts
and harmonised standards adopted under the CRA are not included. This is a study aid, not legal advice.
