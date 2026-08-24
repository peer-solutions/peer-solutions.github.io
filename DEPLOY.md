# Deploying (for Dimitri)

**Status: live at https://peer-solutions.github.io/**

Steps 2–5 below are done. What's left:

- [ ] **Fill in the four links** in `src/config.ts` (step 1) — still `TODO`
- [ ] **Add Lucy as a collaborator** with Write (step 6)
- [ ] Have Lucy set up her account (2FA + private email — step 6)
- [ ] Promote her to co-Owner once her recovery codes are saved (step 3)
- [ ] Custom domain, if you ever want one (step 7)

The rest of this file is kept as the record of how it was set up and what to
check when something breaks.

---

## 1. Fill in the four links

`src/config.ts` → `links`. All four are still `'TODO'`:

```ts
instagram:        'TODO',   // full profile URL
youtubeChannelId: 'TODO',   // starts with UC — channel About page
googleForm:       'TODO',   // the form's shareable link
googleCalendarId: 'TODO',   // Calendar → Settings → Integrate calendar
```

Anything left as `TODO` renders a short visitor-facing "coming soon" note
instead of a dead link, and prints a warning in the build log:

```
[peer-solutions] googleForm is still TODO in src/config.ts — the "Get in touch" buttons are hidden.
```

All four paths were tested locally with real values — the Instagram pill, the
YouTube facade (UC→UU playlist swap, `youtube-nocookie.com`), the agenda-mode
calendar, and both form buttons all render and work.

## 2. `site` is already set

```js
site: 'https://peer-solutions.github.io',
```

There is **no `base`**, and there shouldn't be. The repo is named
`peer-solutions.github.io`, which makes it the org's *root* Pages site served
from `/`. `base` is only for project pages (`org.github.io/repo-name`), and
setting it here would break every asset path.

## 3. Create the org (browser only)

`gh` can't do this — organization creation is Enterprise-only in the API.

**github.com → your avatar → Settings → Organizations → New organization →
Free.** Name it `peer-solutions` (checked: available as of this writing).

### Who owns it

Create it from **your** account, not Lucy's. Whoever creates a free org becomes
its first Owner, and Owners can promote other Owners later — so this isn't a
decision you're locked into.

**The org should end up with two Owners.** A single-owner org is the failure
mode to avoid, and it's worse when that owner is a brand-new account: GitHub
requires 2FA, and if the only 2FA device is lost with no saved recovery codes,
the account often cannot be recovered — and a sole-owner org goes with it.

So:

1. You create the org and are Owner.
2. Lucy gets **Write on the repo** (see step 6). That covers everything in
   `HOW-TO.md` — every post, image and deploy. Owner adds nothing to her weekly
   workflow; it only adds the ability to delete things.
3. Promote her to **co-Owner** once she confirms she has saved her 2FA recovery
   codes somewhere that isn't the phone the 2FA app is on.

Two Owners means no single point of failure, and either of you can add next
year's president without the other.

## 4. Create the repo inside the org

Name it **`peer-solutions.github.io`** — exactly matching the org name is what
makes it the root site. It must be **public**; Pages on the free tier requires
it.

Push to `main`. The workflow in `.github/workflows/deploy.yml` runs on every
push and on manual dispatch.

## 5. Turn on Pages — ⚠️ this one bit us

**Repo Settings → Pages → Source → GitHub Actions.**

Not "Deploy from a branch". This is the most common reason the setup appears to
work and then serves the wrong thing.

**GitHub set this wrong on its own.** Because the repo is named
`<org>.github.io`, Pages auto-enabled itself the moment the repo was created,
with `build_type: legacy` — deploy-from-branch — and kicked off its own
`pages-build-deployment` run. Nobody chose that. It had to be corrected to
`workflow`:

```sh
gh api -X PUT /repos/peer-solutions/peer-solutions.github.io/pages \
  -f 'build_type=workflow'
```

If the site ever starts serving raw repo files instead of the built site, or
stops picking up commits, check this first:

```sh
gh api /repos/peer-solutions/peer-solutions.github.io/pages \
  --jq '{build_type,status}'
# build_type must be "workflow"
```

## 6. Add Lucy

**Repo Settings → Collaborators and teams → Add people → Write.**

Write is the right level: she can commit to `main` from the web UI and the site
rebuilds itself, but she cannot delete the repo or change its settings. Direct
commits to `main` are intended here — the strict schema rejects a malformed post
at build time and the live site stays on its last good version, so the usual
reason for requiring review doesn't apply.

**Do not set up branch protection or require pull requests.** It would mean you
have to approve every session post, which defeats the whole design.

### Two things Lucy should do before her first commit

1. **Settings → Emails → "Keep my email address private."** Otherwise her real
   email address is written into every commit in a public git log, permanently.
   Rewriting history to remove it later is genuinely painful.
2. **Enable 2FA during account setup.** GitHub requires it for contributors. If
   it's deferred she'll hit a hard block partway through a task with no
   explanation of why.

## 7. Custom domain (optional, later)

**The `CNAME` file goes in `public/`, not the repo root.** Astro wipes the
publish directory on every build, so a root `CNAME` disappears on the next
deploy and the domain silently detaches. `public/CNAME` gets copied into the
build output every time.

```
public/CNAME     →     peersolutions.example
```

DNS at the registrar:

| Type | Name | Value |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `peer-solutions.github.io` |

Set **`www` as the primary** in GitHub's Pages settings and let the apex
redirect to it. The `CNAME` record survives GitHub changing those IPs; the
four `A` records don't.

Then enable **Enforce HTTPS** once the certificate provisions (usually minutes,
occasionally up to a day).

---

## Handing it over later

This is the reason the repo sits in an org rather than a personal account.

When Lucy graduates: remove her from **Organization → People**, add the next
president, give them Write on the repo. The URL, the deploy and the content all
stay put. Nothing transfers, nothing breaks, and no one has to hand over
personal account credentials.

This is also why an adult should stay on as an Owner rather than the org being
owned solely by whoever is currently president. Handing over otherwise depends
on a graduated senior who has moved on and stopped reading that inbox — and if
the site ever needs to come down quickly (it names the sponsor and implies
school affiliation), someone reachable needs admin.

If you ever want out entirely, promote someone else to org Owner and remove
yourself. A repo living in a personal account can't be handed off that cleanly.

**Not forks.** If someone suggests Lucy fork the repo instead of joining it:
her commits would land in her own copy, so nothing she posts would reach the
live site without you merging a pull request every week. Forks also start with
Actions disabled, and GitHub's "Contribute → Open pull request" button on a fork
defaults to sending changes *upstream* — meaning the most prominent button on
her screen after committing would propose mailing her session post to you
instead of publishing it.

---

## Notes on decisions worth revisiting

**Astro 7, not 5.** The brief specified Astro 5; current is 7.2.6. The content
collection API it described still works verbatim, so nothing was lost. Astro 7
uses the Rust compiler with strict HTML validation — unclosed tags are now build
errors rather than silently auto-corrected.

**The meeting details are specific.** `config.ts` names Mr. Walker, room 202 and
the Midlothian Library, because the two session flyers already print exactly
that. Making the text vague while showing the same facts in an image wouldn't
have protected anything. To go non-specific you'd need to change **both**: edit
the four `meeting` strings *and* remove the `image:` lines from the two seed
posts in `src/content/posts/`.

Worth a word with Mr. Walker before launch regardless — naming him and the
school on an indexed page implies school endorsement.

**Biology** is commented out in `config.ts`, pending Lucy's confirmation. Her
25 Feb post advertises bio tutoring, so it's probably real; it's a one-line
uncomment.

**`/sessions` archive** was not built. The brief makes it conditional on the
feed passing ~8 entries; there are 2.

## Local commands

```
npm install
npm run dev       # localhost:4321, hot reload
npm run build     # static output to dist/
npm run preview   # serve dist/ exactly as deployed
```

`scripts/prepare-assets.py` regenerates the trimmed logos, the apple touch icon
and the OG image from `peer-solutions-assets/`. It's a one-off — its output is
committed, and you only need it if the source artwork changes.
