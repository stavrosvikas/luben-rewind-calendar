# Luben Rewind Calendar 2026

Pinned strip on the luben.tv home page: 16 doors, 16–31 December 2026. You scratch today's door and the page for that piece of Luben content opens. A separate bar points to the Stoiximan Christmas Calendar.

Everything is in a single file, `luben-rewind.js`: styles, the Stoiximan logo, the ΕΕΕΠ logo and the sounds. No libraries, no build step.

## Putting it on luben.tv

At the spot on the home page where the strip should go (we used just above **Luben Games**, `section.home-games`):

```html
<div id="luben-rewind"></div>
<script src="/path/luben-rewind.js" defer></script>
```

- The strip places itself inside a `.container`, the same one the other home page sections use. So it has the same width and moves with them when the side menu opens on desktop.
- If the site is an SPA and the home page re-renders, call `window.LubenRewind.mount(document.getElementById('luben-rewind'))` again.
- Progress (which doors have been scratched) lives in `localStorage` under `lubenRewind2026`, so no cookie banner is needed.
- Dates follow Athens time (`Europe/Athens`).

## Changing content

At the top of `luben-rewind.js`, in `CONFIG.days`, there is one entry per day: `date`, `type`, `title`, `url`, `img` and `line` (optional copy from the team).
The Stoiximan bar is in `CONFIG.sponsor`: the text, the link and the legal line exactly as it appears in the footer of the Stoiximan calendar.

## Testing

Open `test.html` through a local server (for example `python -m http.server`):

- `test.html?rewindTest=1`: every door can be scratched, nothing is saved, and every reload starts fresh.
- `test.html?rewindToday=2026-12-24`: shows the calendar as if it were that day.

`demo.html` (not in the repo) was only a local copy of the luben.tv home page used for the preview.
