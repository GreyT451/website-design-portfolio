# CLAUDE.md — Portfolio Website

Consolidated project structure. Migrated from `~/Obsidian/Portfolio Website/` and the old scattered `~/AI-Project/Portfolio Website/` layout on 2026-07-02. Backup of both pre-consolidation trees: `/home/shreyas/_pre-consolidation-backup-2026-07-01.tar.gz`.

## Structure

```
Portfolio Website/
├── CLAUDE.md              this file
├── spark/                 live case study — index.html + assets/
├── chef/                  live case study — index.html + assets/
├── fun/                   live "Off the Clock" page — index.html + assets/{CAD,Cars,comfy UI,Renders}/
├── landing/                live home page — landing-element.js (the live card grid, Wix Custom Element <sg-landing>) + index.html (fallback, not on the site) + assets/
├── about/                 live info page — index.html + assets/
├── footer/                footer.html — small page that only loads shared/site-footer.js (was a copy pasted into a Wix embed until 2026-12-17)
├── truckola/              live case study — index.html + assets/
├── isport/                live case study (iSport-1) — index.html + assets/
├── shared/                site-nav.js (<sg-nav>) and site-footer.js (<sg-footer>): the ONE nav bar and ONE footer, loaded by the GitHub project pages and by Wix as Custom Elements. Edit nav/footer links only here.
├── wisecart/              live case study — index.html + assets/
├── zero-g/                PDF-only project — deck sits directly in the folder, no index.html yet
├── clutch/                PDF-only project — deck sits directly in the folder, no index.html yet
├── kinetic/               PDF-only project — deck sits directly in the folder, no index.html yet
├── savannah-scapes/       PDF-only project — deck sits directly in the folder, no index.html yet
├── talk-the-talk/         PDF-only project — deck sits directly in the folder, no index.html yet
├── coffee/                PDF-only project — deck sits directly in the folder, no index.html yet
├── blood-bank/            PDF-only project — deck sits directly in the folder, no index.html yet
├── resume/                resume PDF (ShreyasGharat_Resume.pdf), linked from about/ and footer/
├── _archive/              old drafts, frozen, never edited — subfolders per project + footer/, ideas/
└── _raw-assets/           large original photos/videos/exports, organized by project — spark/, landing/, fun/
```

Each project folder's `index.html` is the deployed markup. Case study notes and design-language documentation live in the Obsidian vault at `~/Obsidian/Shared/Portfolio Website/` (`.md` files only, source of truth for content/design decisions — see `Portfolio-website.md`).

## Design notes

- Each project has a design/context note in my Obsidian vault at /home/shreyas/Obsidian/Shared/Portfolio Website/. Before any design or content work on a project page, find and read its note there.
- Folder and note names in the vault do not exactly match the project folder names here (for example, the fun page's note is "Off the Clock.md" under Fun/). Search the vault folder rather than assuming a path.
- Those notes are the source of truth for design language, locked content, and known issues. If a note conflicts with what's in the HTML, ask me instead of picking one.

## Rules

1. **One live `index.html` per project folder, plus its `assets/`.** Edit in place. Never create `v2`, `-new`, `-copy`, or other duplicate files alongside it — if a page needs a new direction, use `_archive/` for the old version once the new one replaces it.
2. **`_archive/` is read-only history.** Never edit or delete anything inside it. It exists so past drafts and explorations aren't lost, not as a working directory.
3. **Large originals belong in `_raw-assets/`, never in a live project folder.** A project's `assets/` folder should contain only files its `index.html` actually references. Unreferenced/original photos, videos, `.tif` files, and PDFs go in `_raw-assets/<project>/`.
4. **`landing/landing-element.js` is the live source for the home page card grid.** It is the `<sg-landing>` Wix Custom Element on the Home page since 2026-12-02, loaded from its github.io address, so pushing a change updates the live site. Make every card change there, and mirror the same change in `landing/index.html`. `landing/index.html` is only the fallback and is not on the site. This is the one exception to rule 1.

## Nov 2 corrections (portfolio)

Source: `/home/shreyas/Obsidian/Shared/Portfolio Website/Corrections-2026-11-02.md` ("Portfolio corrections, November 2, 2026"), confirmed by Shreyas. These override any locked section.

- Never use: "patent pending", "16 participants", "15/16 reuse", "tested" (iSport-1), "foot spa", "Performance Boost", "suborbital", "led" for Zero-G (he co-led).
- Name: "iSport-1" everywhere (changed 2026-12-02; was "iSport 1").
- Spelling: "Avegen", never "Avagen".
- Hyphen exceptions to the no hyphen rule: "Zero-G", "co-led" and "iSport-1".

## Known gaps (as of 2026-07-02 migration)

- ~~`fun/index.html` referenced `assets/CAD/Gun.jpg`~~ — resolved 2026-07-02: the file never existed anywhere in the old tree, so the dead array entry was removed from `fun/index.html`.

## Nav bar is frozen (Shreyas 2026-12-17)

The navigation bar stays exactly as it is now (`shared/site-nav.js` and the Wix header). Make no changes to it unless Shreyas asks for that specific change.

## Small changes: no archive copy (Shreyas 2026-12-17)

Smaller changes, such as spacing and small layout fixes, are edited in the live HTML and pushed directly. No copy goes into `_archive/` and no other local copy of the HTML is kept for them. Git history is the record. Rule 1's archive step still applies when a page is replaced by a new direction or a rebuild.

## Keep the vault updated (standing rule, Shreyas 2026-12-16)

After every change to the portfolio (a page, the footer, the landing cards, a link, a deploy), update the vault notes in the same session so the next session knows what changed: the project's note in `~/Obsidian/Shared/Portfolio Website/` (for example `truckola-project/Truckola.md`) and the project's entry in `Portfolio-website.md` (status, live URL, commit). This is standing approval to save those updates; no need to ask first. Record what was built and pushed, with dates and commit ids.

## Version control

- This folder is a git repository. Claude Code operates git (init, add, commit, etc.); Shreyas speaks plain English about what he wants and Claude Code translates that into git actions.
- Commit immediately after each approved change, before starting the next task, with a one-line plain-English commit message.
- Push to origin after every commit. Local work must never end a session unpushed.
- Never commit `_raw-assets/` or `_archive/` — both are excluded via `.gitignore` and should stay that way.
- Before any large or risky change, commit first so there is a clean point to return to.
