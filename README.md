# Declarative Partial Updates, in one tiny vanilla demo

This repo is a small showcase for the concept, without a frontend framework, bundler, or workspace tooling. It uses a tiny Express server so routing stays readable.

It has two main pages that render the same travel-day dashboard:

- `/normal` fetches JSON and uses vanilla JavaScript to replace the grid after itinerary, flight status, and local tips are ready.
- `/dpu` streams HTML immediately, then sends `<template for="...">` patches as each travel card becomes ready.

## Run

```bash
npm start
```

Then open:

- `http://localhost:3000/normal`
- `http://localhost:3000/dpu`

`http://localhost:3000/` redirects to `/dpu`.

## Structure

```text
server.mjs          # tiny entrypoint
pages/
  normal.html       # normal JS page with one placeholder
  dpu.html          # DPU page with <!-- DPU_STREAM --> marker
src/
  data/
    cards.mjs       # demo data and artificial delays
  rendering/
    cards.mjs       # card skeletons, ready cards, DPU patches
    escape-html.mjs # escaping for generated HTML fragments
    templates.mjs   # {{placeholder}} replacement and marker split helper
  routes/
    api.mjs         # /api/cards
    pages.mjs       # / redirect, /normal, /dpu
  server.mjs        # Express app composition
public/
  normal.js         # client-side renderer for /normal
  styles.css        # shared styling
```

## The core idea

The DPU route sends placeholder ranges:

```html
<?start name="card-flight">
<article class="card skeleton">...</article>
<?end>
```

Then it streams patches over the same HTTP response:

```html
<template for="card-flight">
  <article class="card ready">...</article>
</template>
```

A browser with native DPU support can replace the matching range as the patch is parsed. The page does not need app-level JavaScript for the update protocol.

The artificial delays are intentionally visible: the slowest card takes 3 seconds, so the difference between "wait for everything" and "stream each ready region" is easy to see.
