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

## 300×250 μέσα στα άρθρα

Ίδιο αρχείο, ίδια πρόοδος με το calendar: ό,τι ξύστηκε στο ένα εμφανίζεται ξυσμένο και στο άλλο.

```html
<div id="luben-rewind-mpu" data-click="%%CLICK_URL_UNESC%%"></div>
<script src="/path/to/luben-rewind.js"></script>
```

- Δείχνει μόνο τη σημερινή μέρα, χωρίς πλοήγηση. Πριν τις 19/12 γράφει «Ξεκινάει 19 ΔΕΚ», μετά τις 31/12 δείχνει την τελευταία.
- **Ad Manager:** για να είναι κοινή η πρόοδος, το creative πρέπει να τρέχει στο origin του luben.tv. Χρησιμοποιήστε Custom/HTML creative **χωρίς SafeFrame** («Serve into a SafeFrame» off). Σε SafeFrame το banner έχει δική του, ξεχωριστή αποθήκευση και ο χρήστης θα ξύνει ξανά.
- Το `data-click` περνάει το click macro του ad server. Χωρίς αυτό, τα links ανοίγουν κανονικά.
- Δοκιμή: `mpu.html`

## Πώς ανοίγουν οι μέρες (δεν χρειάζεται να κάνει τίποτα ο Σπύρος)

Όλα γίνονται αυτόματα από το ρολόι, με ώρα Ελλάδας (Europe/Athens), σε calendar και 300×250:

| Μέρα | Τι βλέπει ο χρήστης |
|---|---|
| Σημερινή | «ΞΥΣΕ ΜΕ ✦ ΣΗΜΕΡΑ ✦». Μόλις ξυστεί, ανοίγει το βίντεο |
| Προηγούμενες | Ξύνονται κι αυτές («ΤΟ ΕΧΑΣΕΣ; ΞΥΣΕ ΤΟ») |
| Επόμενες | Κλειδωμένες με λουκέτο, δεν ξύνονται |
| Ήδη ξυσμένες | Thumbnail με κουμπί play. Ένα κλικ ανοίγει το βίντεο |

- Η νέα μέρα ανοίγει στις 00:00 ώρα Ελλάδας. Δεν χρειάζεται deploy ή αλλαγή κάθε μέρα.
- Το 300×250 δείχνει μόνο τη σημερινή μέρα. Οι προηγούμενες ξύνονται μόνο μέσα στο calendar.
- Οι μέρες, οι τίτλοι και τα links είναι στο `CONFIG.days`, στην κορυφή του `luben-rewind.js`. Για να αλλάξει βίντεο σε μια μέρα, αλλάζει μόνο εκεί.
- Τι έχει ξύσει ο χρήστης κρατιέται στο `localStorage` του luben.tv (κλειδί `lubenRewind2026`), κοινό για calendar και 300×250.
- Για έλεγχο άλλης μέρας: `?rewindToday=2026-12-24` στο URL. Για να ξύνονται όλα χωρίς να αποθηκεύεται τίποτα: `?rewindTest=1`.
