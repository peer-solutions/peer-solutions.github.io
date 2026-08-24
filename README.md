# Peer Solutions

A one-page site for Peer Solutions, a student-run peer tutoring club: what we
tutor, when we meet, and how to get in touch.

- **Updating the site (Lucy):** [HOW-TO.md](HOW-TO.md)
- **Deploying it (Dimitri):** [DEPLOY.md](DEPLOY.md)

## Stack

Astro 7, static output, no framework and no CSS library — plain scoped CSS in
`.astro` files plus one global token sheet. The only JavaScript on the page is a
~10-line facade that defers the YouTube embed until someone clicks it.

```
npm install
npm run dev       # localhost:4321
npm run build     # → dist/
npm run preview   # serve dist/ as deployed
```

## Where things live

| | |
|---|---|
| `src/config.ts` | Names, roles, subjects, meeting details, all external links. Nothing about the club is hardcoded in a component. |
| `src/content/posts/` | The session feed. One markdown file per post, plus `_template.md`. |
| `src/content.config.ts` | The frontmatter schema. Deliberately strict — a typo fails the build instead of publishing something broken. |
| `src/styles/global.css` | Palette tokens, type scale, reset. The only global stylesheet. |
| `src/assets/` | Trimmed logos and post images, served through `<Image />`. |
| `scripts/prepare-assets.py` | One-off; regenerates trimmed logos, the touch icon and the OG image. Output is committed. |

## Two things not to undo

**`--ps-green` is never text on a light background.** It measures 2.06:1 on
paper, 1.71 on pale green, 1.45 on sage — all fail WCAG AA. It's for rules,
borders, fills and the triangle motif. Links are purple text with a green
underline. The full contrast table is in a comment at the top of `global.css`.

**The collection glob is `'**/[^_]*.md'`, not `'**/*.md'`.** The glob loader
doesn't skip underscore-prefixed files on its own, so a plain `*.md` publishes
`_template.md` to the live site as a real post.
