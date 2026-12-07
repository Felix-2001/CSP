# Vanilla or React? The sauna listing, built twice

The same page, two ways:

- **Vanilla (E4):** `listing.html` with `api.js` and `app.js`.
- **React (E5):** `listing/`, a Vite + React + TypeScript app in `app/`.

Both load the saunas from the course API, show loading, error, empty and data states, handle 429, filter by group size and add up the ticked evenings. The React version also has a search box and one page per sauna (`#/sauna/smoke`) and a 404 view.

## Numbers

Measured with Lighthouse 12 (headless Chrome, mobile settings, three runs each, middle value). The pages and a fake API ran on my own computer, with gzip turned on like on GitHub Pages. The numbers will differ on the real network, but the two pages are measured the same way.

| | Vanilla `listing.html` | React `listing/` |
|---|---|---|
| JavaScript I wrote (lines) | 220 (JS) | 509 (TS and TSX, with search, detail page and 404) |
| JavaScript sent to the browser (gzip) | 3.2 kB | 86 kB |
| All files of the page (gzip, with pictures) | 313 kB | 395 kB |
| First Contentful Paint | 0.75 s | 1.4 s |
| Largest Contentful Paint | 2.5 s | 2.4 s |
| Total Blocking Time | 39 ms | 66 ms |
| Lighthouse Performance | 97 | 97 |
| Lighthouse Accessibility | 100 | 100 |
| Lighthouse Best Practices | 96 | 96 |
| Lighthouse SEO | 91 | 91 |

What I read from this:

- React sends about 27 times more JavaScript (86 kB against 3.2 kB), and the first paint comes later (the page is empty until React has started).
- The largest content (the sauna picture) arrives at about the same time, so the page *feels* about the same, and the score is the same.
- The total size is close because the pictures weigh more than the code.

## What was easier

- **No manual DOM work.** In vanilla I built every card with `createElement`, hid cards with `hidden` and updated the total price by hand. In React the screen is a function of the data: the total is calculated while rendering, and the filter is `saunas.filter(...)`. There is no "forgot to update the status text" bug.
- **Sharing state.** The ticked evenings are kept in one place. The list and the detail page show the same ticks, and I did not have to write anything to keep them in sync.
- **Types.** The compiler made me handle every `null` from the API (no price, no date, no capacity), because the types say `number | null`. In vanilla I had to remember it.
- **Routes.** A page per sauna took a few lines with `HashRouter`, and reload works.

## What was harder

- **Setup and tooling.** Node, npm, Vite, TypeScript, a build step, and a GitHub Actions workflow to publish. Vanilla is just files.
- **More code for the same result** (509 against 220 lines), because of types, components and the detail page.
- **Linking two worlds.** The React part and the plain pages are different apps, so the links between them are plain `<a>` tags (`../index.html`), and the images and the style sheet are copied into `app/`. Two copies of the navigation have to be kept equal by hand.
- **Mistakes are less obvious.** An effect that runs twice, or changing an array in place so nothing updates, are new kinds of bugs.

## What I would give the client

For the page as it is today, one list with a filter and ticks, **vanilla is enough**: it is smaller, faster to paint, and anyone who knows HTML can change it. I would give the client the React version only if the booking part grows (a full booking flow, accounts, more pages with shared state), because that is where React's state and components pay for the extra setup.

## About the numbers

- Lighthouse numbers vary a little from run to run. The three runs of each page were within a few points.
- The fake API returned the real data of customer 6, so the page loads the same three saunas as the live one.
