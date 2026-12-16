# Luben Rewind Calendar 2026

Μπάρα στην αρχική του luben.tv με 16 πορτάκια, **16–31 Δεκεμβρίου 2026**. Κάθε μέρα ξύνεται το σημερινό πορτάκι, παίζει το vortex της Stoiximan και ανοίγει η σελίδα του βίντεο στο luben.tv. Από κάτω υπάρχει η μπάρα της Stoiximan (Christmas Calendar) με τη νομική γραμμή και το logo της ΕΕΕΠ.

Υπάρχει και έκδοση **300×250** για τα άρθρα, που δείχνει μόνο τη σημερινή μέρα.

## Τι ανεβαίνει

```
luben-rewind.js        το widget (styles, κείμενα, μέρες, logos Stoiximan και ΕΕΕΠ μέσα στο αρχείο)
assets/                πρέπει να είναι δίπλα στο luben-rewind.js
  stx-vortex.json        το vortex της Stoiximan (Lottie, από το After Effects τους)
  lottie_light.min.js    ο player του Lottie (lottie-web 5.12.2), φορτώνει μόνο όταν χρειαστεί
  stx-logo-sprite.png    το animation του logo Stoiximan
  StoiximanSans-Bold.woff2
```

Το widget βρίσκει μόνο του τον φάκελο `assets/` δίπλα στο script. Αν τα αρχεία μπουν αλλού, βάλτε τη διαδρομή στο `CONFIG.assetBase` (π.χ. `'/static/rewind/'`, με `/` στο τέλος).

Δεν χρειάζονται τα: `test.html`, `mpu.html`, `index.html` (σελίδες δοκιμής), `tools/` (πηγές του vortex και logos), `sheet-update.tsv`.

## Μπάρα στην αρχική

Στο σημείο της αρχικής που θα μπει (το είχαμε δοκιμάσει ακριβώς πάνω από τα **Luben Games**, `section.home-games`):

```html
<div id="luben-rewind"></div>
<script src="/path/luben-rewind.js" defer></script>
```

- Μπαίνει μόνη της μέσα σε `.container`, όπως οι άλλες ενότητες της αρχικής, οπότε έχει το ίδιο πλάτος.
- Αν η αρχική ξαναχτίζεται χωρίς reload (SPA), καλέστε ξανά `window.LubenRewind.mount(document.getElementById('luben-rewind'))`.

## 300×250 στα άρθρα

```html
<div id="luben-rewind-mpu" data-click="%%CLICK_URL_UNESC%%"></div>
<script src="/path/luben-rewind.js" defer></script>
```

- Δείχνει μόνο τη σημερινή μέρα, χωρίς πλοήγηση. Πριν τις 16/12 γράφει «Ξεκινάει 16 ΔΕΚ». Μετά τις 31/12 δείχνει την τελευταία μέρα.
- **Ad Manager:** για να είναι κοινή η πρόοδος με την αρχική, το creative πρέπει να τρέχει στο luben.tv. Custom/HTML creative **χωρίς SafeFrame** («Serve into a SafeFrame» off). Μέσα σε SafeFrame το banner έχει δική του αποθήκευση και ο χρήστης θα ξανάξυνε.
- Το `data-click` περνάει το click macro του ad server. Χωρίς αυτό τα links ανοίγουν κανονικά.

## Πώς δουλεύει live (δεν χρειάζεται να γίνει τίποτα κάθε μέρα)

Όλα πάνε με το ρολόι, σε ώρα Ελλάδας (Europe/Athens), και στην αρχική και στο 300×250:

| Μέρα | Τι βλέπει ο χρήστης |
|---|---|
| Σημερινή | Πορτάκι για ξύσιμο με «✦ ΣΗΜΕΡΑ ✦». Μόλις ξυστεί: vortex και μετά η σελίδα του βίντεο |
| Προηγούμενες | Ξύνονται κι αυτές («ΤΟ ΕΧΑΣΕΣ;») |
| Επόμενες | Κλειδωμένες με λουκέτο, δεν ανοίγουν |
| Ήδη ξυσμένες | Thumbnail με play. Ένα κλικ ανοίγει το βίντεο |

- Η νέα μέρα ανοίγει στις 00:00 ώρα Ελλάδας, ακόμα κι αν η σελίδα έμεινε ανοιχτή από χθες.
- Η ώρα έρχεται από τον server του luben.tv (το header `Date` μιας μικρής HEAD κλήσης στο `/`), όχι από το ρολόι της συσκευής. Έτσι όποιος αλλάξει την ημερομηνία στο κινητό του δεν ανοίγει μελλοντικές μέρες. Αν ο server δεν απαντήσει σε 1,5s, χρησιμοποιείται το ρολόι της συσκευής.
- Τι έχει ξύσει ο χρήστης κρατιέται στον browser του (`localStorage`, κλειδί `lubenRewind2026`), κοινό για αρχική και 300×250. Δεν είναι cookie και δεν χρειάζεται cookie banner.
- Όσο ο χρήστης ξύνει, ο browser φορτώνει κρυφά τη σελίδα του βίντεο (Chrome/Edge), ώστε όταν τελειώσει το vortex να εμφανιστεί αμέσως.
- Οι μέρες, οι τίτλοι, τα links και οι εικόνες είναι στο `CONFIG.days`, στην κορυφή του `luben-rewind.js`. Για να αλλάξει βίντεο μια μέρα, αλλάζει μόνο εκεί.
- Η μπάρα της Stoiximan είναι στο `CONFIG.sponsor`: κείμενα, tracking link, νομική γραμμή.

## Δοκιμή

Τρέξτε έναν τοπικό server στον φάκελο (π.χ. `python -m http.server`) και ανοίξτε `test.html` (αρχική) ή `mpu.html` (300×250).

- `?rewindToday=2026-12-24`: δείχνει το calendar σαν να ήταν εκείνη η μέρα.
- `?rewindTest=1`: σαν να είναι 31/12, ξύνονται όλα, τίποτα δεν αποθηκεύεται, κάθε refresh ξεκινάει από την αρχή.

Αυτά δουλεύουν **μόνο** σε localhost, 127.0.0.1 και *.github.io. Στο luben.tv αγνοούνται, ώστε κανείς να μην ανοίγει μελλοντικές μέρες από το URL. Για δοκιμή σε staging server, βάλτε προσωρινά `preview: true` στο `CONFIG` και ξανά `false` πριν το live.
