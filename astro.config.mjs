// @ts-check
import { defineConfig } from 'astro/config';

// ─────────────────────────────────────────────────────────────────────────────
//  The site is the `peer-solutions` org's root Pages site, which is why the
//  repo is named `peer-solutions.github.io` and why there is no `base` here.
//
//  There is deliberately no `base` setting. A root Pages site is served from
//  '/', so adding one would break every asset path. `base` is only needed for
//  a project page (org.github.io/repo-name).
//
//  Moving to a custom domain later: change `site` to the new origin and add
//  public/CNAME. Still no `base`. See DEPLOY.md.
// ─────────────────────────────────────────────────────────────────────────────

export default defineConfig({
  site: 'https://peer-solutions.github.io',

  // Static HTML out. No server, no adapter, no runtime.
  output: 'static',

  build: {
    // Emit /about/index.html rather than /about.html — plays nicely with Pages.
    format: 'directory',
  },
});
