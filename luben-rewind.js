/* LUBEN REWIND CALENDAR 2026 — self-contained widget.
   Embed: <div id="luben-rewind"></div> + <script src="luben-rewind.js" defer></script>
   Preview another day: add ?rewindToday=2026-12-24 to the page URL.
   Test everything: add ?rewindTest=1 — every door can be scratched, nothing is saved (fresh on every reload).
   Copy for each door goes in `line` (written by the Luben team). */
(function () {
  'use strict';

  var CONFIG = {
    sponsor: {
      lead: 'Δες εδώ το',
      text: 'Christmas Calendar της Stoiximan',
      url: 'https://promos.stoiximan.gr/christmas-calendar-2026/index.html',
      // exact line from the footer of the Stoiximan Christmas Calendar page
      legal: '21+ | ΑΡΜΟΔΙΟΣ ΡΥΘΜΙΣΤΗΣ ΕΕΕΠ | ΚΙΝΔΥΝΟΣ ΕΘΙΣΜΟΥ & ΑΠΩΛΕΙΑΣ ΠΕΡΙΟΥΣΙΑΣ | ΕΟΠΑΕ - ΓΡΑΜΜΗ ΣΥΜΒΟΥΛΕΥΤΙΚΗΣ: 1114 | ΠΑΙΞΕ ΥΠΕΥΘΥΝΑ',
      legalShort: '21+ | ΠΑΙΞΕ ΥΠΕΥΘΥΝΑ',
    eeep: 'data:image/png;base64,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', // ΕΕΕΠ logo from the footer of the Stoiximan Christmas Calendar page (assets/eeep-logo-color.png)
      logo: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22108%22 height=%2216%22 viewBox=%220 0 108 16%22 fill=%22none%22%3E%3Cpath d=%22M59.9425 15.6575H55.51V3.4255H59.9425V15.6575ZM39.9419 3.4255H35.5094V15.6575H39.9419V3.4255ZM39.9419 0.916607H35.5094V2.58181H39.9419V0.916607ZM59.9425 0.916607H55.51V2.58181H59.9425V0.916607ZM34.5431 9.54189C34.5431 13.3209 31.8449 15.9571 27.9133 15.9571C23.9816 15.9571 21.2834 13.3209 21.2834 9.54189C21.2834 5.84354 23.896 3.12378 27.9133 3.12595C31.9305 3.12378 34.5431 5.84354 34.5431 9.54189ZM30.1971 9.52736C30.1971 7.89958 29.4215 6.66363 27.9132 6.66363C26.4049 6.66363 25.6293 7.89958 25.6293 9.52736C25.6293 11.1551 26.3764 12.3911 27.9132 12.3911C29.45 12.3911 30.1971 11.1551 30.1971 9.52736ZM77.3459 3.12595C75.1296 3.12595 73.9802 4.675 73.2076 7.02973V7.02849C73.2076 4.9744 71.9539 3.12595 69.7636 3.12595C67.5476 3.12595 66.3982 4.67447 65.6256 7.02849V3.4255H61.1932V15.6575H65.6256V11.2894C65.6295 8.77698 66.7545 7.30558 67.6812 7.30558C68.3981 7.30558 68.7751 7.77975 68.7751 8.85619V15.6575H73.2076V11.3023C73.2076 8.78194 74.3352 7.30558 75.2635 7.30558C75.9804 7.30558 76.3575 7.77975 76.3575 8.85619V15.6575H80.7899V7.02849C80.7899 4.9744 79.5363 3.12595 77.3459 3.12595ZM20.7782 11.9924C20.5652 12.1033 20.3284 12.1428 20.0799 12.1428C19.4586 12.1428 18.93 11.7734 18.93 10.9815V5.79999H20.8769V3.4255H18.93V0.916607L14.4975 1.60289V11.6523C14.4975 14.535 16.1738 15.9571 18.6523 15.9571C19.6406 15.9571 21.0305 15.54 21.6172 15.0848L20.7782 11.9924ZM93.835 8.56488V15.6575H89.4025V13.6094C88.6656 14.9292 87.4256 15.9571 85.5957 15.9571C83.3608 15.9571 81.6693 14.4126 81.6693 12.0121C81.6693 9.53223 83.5833 8.06009 85.9505 8.06009C87.7521 8.06009 89.0654 8.74289 89.4025 9.00147C89.4025 7.54341 88.2367 6.77705 86.5236 6.77705C85.2991 6.77705 84.0158 7.39969 83.4524 7.80763L82.5384 4.4387C84.0015 3.58646 85.8903 3.12595 87.8994 3.12595C91.5254 3.12595 93.835 5.15375 93.835 8.56488ZM89.4025 10.2906C88.9202 10.0727 88.3533 9.90061 87.6413 9.90061C86.7019 9.90061 85.8904 10.5381 85.8904 11.5678C85.8904 12.4676 86.6521 13.0534 87.4539 13.0534C88.9715 13.0534 89.4025 11.5188 89.4025 10.2906ZM9.16886 5.59754C7.79616 5.59754 6.53786 6.24846 6.07524 7.08034H6.81673C8.32535 7.08034 9.15274 8.01963 9.15274 9.23179C9.15274 10.8377 7.48548 11.8994 5.27745 11.8994C3.95503 11.8994 2.16547 11.4566 1.12387 10.7772L0 14.9198C1.55515 15.6372 3.67799 15.9571 5.31628 15.9571C10.4916 15.9571 13.531 13.3945 13.531 10.1291C13.531 7.32431 11.5565 5.59754 9.16886 5.59754ZM47.7259 7.42164C45.8214 7.42164 45.2587 5.13535 45.4378 3.4255H40.9083C40.7146 6.01361 41.8123 8.64452 44.3017 9.82163C44.3017 9.82163 41.6712 10.9815 40.9083 15.6575H45.4378C45.6542 13.4138 46.7622 11.9062 47.7259 11.1863C48.6896 11.9062 49.7977 13.4138 50.014 15.6575H54.5436C53.7806 10.9815 51.1502 9.82163 51.1502 9.82163C53.6395 8.64452 54.7372 6.01361 54.5436 3.4255H50.014C50.1931 5.13535 49.6304 7.42164 47.7259 7.42164ZM103.656 3.12595C101.44 3.12595 100.291 4.67447 99.5181 7.02849V3.4255H95.0856V15.6575H99.5181V11.2894C99.522 8.77698 100.647 7.30558 101.574 7.30558C102.29 7.30558 102.668 7.77975 102.668 8.85619V15.6575H107.1V7.02849C107.1 4.9744 105.846 3.12595 103.656 3.12595ZM4.36211 10.3595C5.73481 10.3595 6.99311 9.70859 7.45573 8.87671H6.71423C5.20562 8.87671 4.37822 7.93742 4.37822 6.72526C4.37822 5.11938 6.04549 4.05768 8.25351 4.05768C9.57593 4.05768 11.3655 4.50049 12.4071 5.17981L13.531 1.03727C11.9758 0.319877 9.85297 0 8.21469 0C3.03935 0 2.4633e-06 2.56254 2.4633e-06 5.82792C2.4633e-06 8.63274 1.97452 10.3595 4.36211 10.3595Z%22 fill=%22white%22/%3E%3C/svg%3E' // white wordmark, inlined from assets/stoiximan-logo-white.svg
    },
    storageKey: 'lubenRewind2026',
    containerClass: 'container', // luben.tv home sections use .container (max 980px, centered)
    days: [
      {date: "2026-12-19", type: "Video", title: "ΚΑΛΗΝΥΧΤΑ ΓΛΥΚΙΑ ΠΡΙΓΚΙΠΙΣΣΑ: Όλο το drama με την κολλητή του Αργυρού", url: "https://luben.tv/video/kalinychta-glykia-prigkipissa-olo-to-drama-277781", img: "https://cdnv2.luben.tv/uploads/2026/10/swm-6ace4e3b42fe6-1-.jpg", line: ""},
      {date: "2026-12-20", type: "Video", title: "ΜΟΥΦΑ ΒΙΒΛΙΟ για να το παίζετε διανοούμενοι, στο Dragons' Den", url: "https://luben.tv/video/moufa-vivlio-gia-na-to-paizete-dianoou-279087", img: "https://cdnv2.luben.tv/uploads/2026/10/swm-6ae3328e17da6-1-8.jpg", line: ""},
      {date: "2026-12-21", type: "Video", title: "ΨΙΛΟΝΑΡΚΙΣΣΟΣ ΜΠΡΟ ονόματι ΝΙΚΟΔΗΜΟΣ πάει GNTM", url: "https://luben.tv/video/psilonarkissos-bro-onomati-nikodimo-277173", img: "https://cdnv2.luben.tv/uploads/2026/10/swm-6abe52fea2768-1.jpg", line: ""},
      {date: "2026-12-22", type: "Video", title: "Τύπισσα με καλή διατροφή λούζει First Date με Οδυσσέα", url: "https://luben.tv/video/typissa-me-kali-diatrofi-louzei-first-date-me-o-280217", img: "https://cdnv2.luben.tv/uploads/2026/11/swm-6af4858432849-1b.jpg", line: ""},
      {date: "2026-12-23", type: "Video", title: "ΕΚΤΟΣ ελέγχου Ποτσέπης δίνει στον Κουσουλό τη συνέντευξη της ζωής του", url: "https://luben.tv/video/ektos-elegchou-potsepis-dinei-ston-kou-281048", img: "https://cdnv2.luben.tv/uploads/2026/11/swm-6b04738065735-1-6.jpg", line: ""},
      {date: "2026-12-24", type: "Video", title: "First Dates: «Βαρόνος της Νύχτας» ρίχνει άκυρο στη J-Lo των Ιωαννίνων", url: "https://luben.tv/video/first-dates-aftoapokaloumenos-varonos-tis-ny-277420", img: "https://cdnv2.luben.tv/uploads/2026/10/swm-6ac4e1fcea70b-1-3.jpg", line: ""},
      {date: "2026-12-25", type: "Video", title: "First Dates: Αυτοαποκαλούμενος ΤΡΑΠΕΡ από Λαμία", url: "https://luben.tv/video/first-dates-aftoapokaloumenos-traper-apo-lami-278869", img: "https://cdnv2.luben.tv/uploads/2026/10/swm-6adb5d31a398d-18999777.jpg", line: ""},
      {date: "2026-12-26", type: "Video", title: "Διαστρεβλάκης-Παπακωστοπούλου off camera στο OPEN", url: "https://luben.tv/video/diastrevlakis-papakostopoulou-ginon-281240", img: "https://cdnv2.luben.tv/uploads/2026/11/swm-6b085c231d260-1-8.jpg", line: ""},
      {date: "2026-12-27", type: "Video", title: "Enterpreneur από Βερσαλλίες δίνει One Woman Show στο Dragons' Den", url: "https://luben.tv/video/enterpreneur-apo-versallies-dinei-one-woman-show-sto-dragons-den-278693", img: "https://cdnv2.luben.tv/uploads/2026/10/swm-6ad8efc085304-1-7.jpg", line: ""},
      {date: "2026-12-28", type: "Video", title: "GNTM: Έξαλλη υποψήφια από Κατερίνη μπριζώνει άσχημα", url: "https://luben.tv/video/gntm-exalli-ypopsifia-apo-katerini-brizo-276805", img: "https://cdnv2.luben.tv/uploads/2026/09/swm-6ab52510e9705-189.jpg", line: ""},
      {date: "2026-12-29", type: "Video", title: "ΚΑΡΒΕΛΑΣ IS BACK: Ο Νίκος πήγε στον Μπογδάνο", url: "https://luben.tv/video/karvelas-is-back-o-nikos-pige-ston-bogdano-276573", img: "https://cdnv2.luben.tv/uploads/2026/09/swm-6aad47b89b39c-1898.jpg", line: ""},
      {date: "2026-12-30", type: "Video", title: "First Dates: Άρρωστος μαλλάκιας κατακτά 9,7/10 Πατρινιά", url: "https://luben.tv/video/first-dates-arrostos-mallakias-xeperna-ta-red-flags-ka-277618", img: "https://cdnv2.luben.tv/uploads/2026/10/swm-6ac8eb8f2e1eb-adidas-orizontio-thumb.jpg", line: ""},
      {date: "2026-12-31", type: "Video", title: "First Dates: Ξαναμμένη Ευβοιώτισσα και locked in Σαλονικιός", url: "https://luben.tv/video/first-dates-xanammeni-evvoiotissa-kai-locked-in-saloni-277291", img: "https://cdnv2.luben.tv/uploads/2026/10/swm-6abfcbe847592-18999.jpg", line: ""}
    ]
  };

  var PINK = '#ff2b6e', GOLD = '#ffc83d';
  var LOGO_HTML = '<div class="lrw-logo">LUBEN <b>REWIND</b> CALENDAR</div>';
  var LOCK_SVG = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';

  /* ---------- date (Athens time) ---------- */
  function todayAthens() {
    var q = /[?&]rewindToday=(\d{4}-\d{2}-\d{2})/.exec(location.search);
    if (q) return q[1];
    var p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Athens', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
    return p; // YYYY-MM-DD
  }
  var TEST = /[?&]rewindTest=1/.test(location.search);
  var TODAY = TEST ? '2026-12-31' : todayAthens();
  var testOpened = [];
  function state(d) { return d.date > TODAY ? 'locked' : (d.date === TODAY ? 'today' : 'past'); }
  function dayNum(d) { return +d.date.slice(8); }
  var MONTHS = ['', 'Ιαν', 'Φεβ', 'Μαρ', 'Απρ', 'Μαΐ', 'Ιουν', 'Ιουλ', 'Αυγ', 'Σεπ', 'Οκτ', 'Νοε', 'Δεκ'];

  /* ---------- storage ---------- */
  function opened() { if (TEST) return testOpened; try { return JSON.parse(localStorage.getItem(CONFIG.storageKey)) || []; } catch (e) { return []; } }
  function markOpened(date) { var o = opened(); if (o.indexOf(date) < 0) { o.push(date); if (TEST) return; try { localStorage.setItem(CONFIG.storageKey, JSON.stringify(o)); } catch (e) {} } }
  function isOpened(d) { return opened().indexOf(d.date) >= 0; }

  /* ---------- css ---------- */
  var css = '\
.lrw{--pink:' + PINK + ';--gold:' + GOLD + ';font-family:"Luben Web",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#fff;box-sizing:border-box}\
.lrw *{box-sizing:border-box;font-family:inherit}\
.lrw-wrap{display:block;width:100%;min-width:0}\
.lrw-strip{position:relative;overflow:hidden;border-radius:18px;margin:16px 0;padding:18px 20px 12px;max-width:100%;min-width:0;background:radial-gradient(120% 140% at 0% 0%,#4a0d2c 0%,#1d1020 45%,#121318 100%);border:1px solid rgba(255,43,110,.35);box-shadow:0 0 0 1px rgba(255,255,255,.03) inset,0 10px 40px -12px rgba(255,43,110,.45)}\
.lrw-head{display:flex;align-items:center;gap:14px;flex-wrap:wrap;position:relative;z-index:2}\
.lrw-logo{font-weight:900;font-style:italic;font-size:26px;letter-spacing:.5px;line-height:1;text-transform:uppercase}\
.lrw-logo b{color:var(--pink)}\
.lrw-logo small{display:block;font-size:11px;letter-spacing:3px;font-style:normal;color:#ffb3cb;margin-top:4px;font-weight:700}\
.lrw-cta{margin-left:auto;background:var(--pink);color:#fff;border:0;border-radius:999px;padding:11px 20px;font:inherit;font-weight:800;font-size:14px;cursor:pointer;box-shadow:0 0 22px rgba(255,43,110,.6);animation:lrwPulse 1.8s ease-in-out infinite}\
.lrw-cta:hover{filter:brightness(1.1)}\
@keyframes lrwPulse{50%{box-shadow:0 0 34px rgba(255,43,110,.95);transform:scale(1.03)}}\
.lrw-rowwrap{position:relative;z-index:2}\
.lrw-row{display:flex;gap:8px;overflow-x:auto;padding:14px 2px 10px;position:relative;scrollbar-width:none;cursor:grab;-webkit-overflow-scrolling:touch}\
.lrw-row.dragging{cursor:grabbing}\
.lrw-arr{position:absolute;top:50%;transform:translateY(-50%);z-index:3;width:32px;height:32px;border-radius:50%;border:0;background:rgba(22,23,26,.92);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 0 0 1px rgba(255,255,255,.15),0 4px 14px rgba(0,0,0,.5);transition:opacity .2s}\
.lrw-arr:hover{background:var(--pink)}\
.lrw-arr.l{left:-6px}.lrw-arr.r{right:-6px}\
.lrw-arr[hidden]{display:flex;opacity:0;pointer-events:none}\
.lrw-row::-webkit-scrollbar{display:none}\
.lrw-mini{flex:0 0 auto;width:54px;height:64px;border-radius:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:900;font-size:20px;cursor:pointer;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);transition:transform .15s;background-size:cover;background-position:center;position:relative;overflow:hidden}\
.lrw-mini small{font-size:9px;font-weight:700;opacity:.7;letter-spacing:1px}\
.lrw-mini:hover{transform:translateY(-3px)}\
.lrw-mini.is-locked{opacity:.45;cursor:default}\
.lrw-mini.is-today{background:linear-gradient(135deg,var(--pink),#ff7a3d);border-color:#fff;box-shadow:0 0 18px rgba(255,43,110,.8)}\
.lrw-mini.is-open::after{content:"";position:absolute;inset:0;background:rgba(0,0,0,.45)}\
.lrw-mini.is-open span,.lrw-mini.is-open small{position:relative;z-index:1}\
.lrw-ad{position:relative;z-index:2;display:block;margin-top:4px;border-radius:12px;overflow:hidden;background:#01143c;text-decoration:none;color:#fff;transition:filter .15s}\
.lrw-ad:hover{filter:brightness(1.15)}\
.lrw-ad-main{display:flex;align-items:center;gap:14px;padding:10px 12px 10px 16px}\
.lrw-ad-logo{height:15px;width:auto;flex:0 0 auto}\
.lrw-ad-sep{width:1px;align-self:stretch;background:rgba(255,255,255,.2)}\
.lrw-ad-txt{font-size:12px;font-weight:600;opacity:.85}\
.lrw-ad-txt b{display:block;font-size:17px;font-weight:900;letter-spacing:.3px;text-transform:uppercase;opacity:1;line-height:1.05}\
.lrw-ad-go{margin-left:auto;flex:0 0 auto;width:36px;height:36px;border-radius:50%;background:#0055ff;display:flex;align-items:center;justify-content:center}\
.lrw-ad-ball{margin-left:auto;margin-top:-6px;width:40px;height:50px;filter:drop-shadow(0 0 8px rgba(80,140,255,.6));flex:0 0 auto;transform-origin:50% 0;animation:lrwSwing 2.6s ease-in-out infinite}\
@keyframes lrwSwing{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}\
.lrw-ad-ball+.lrw-ad-go{margin-left:6px}\
.lrw-ad-legal{display:flex;align-items:center;gap:8px;padding:5px 16px;font-size:9px;font-weight:600;letter-spacing:.3px;background:#0055ff;color:#fff}\
.lrw-ad-eeep{width:20px;height:20px;flex:0 0 auto;border-radius:3px}\
.lrw-play{position:absolute;left:50%;top:42%;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:rgba(255,43,110,.92);display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 4px rgba(255,255,255,.25),0 6px 18px rgba(0,0,0,.5);pointer-events:none;transition:transform .2s}\
.lrw-play svg{width:22px;height:22px;margin-left:3px}\
.lrw-door:hover .lrw-play{transform:scale(1.12)}\
.lrw-mpu .lrw-stage{position:relative;flex:1 1 auto;min-height:0;display:flex}\
.lrw-mpu .lrw-nav{position:absolute;top:50%;z-index:3;width:32px;height:32px;margin-top:-16px;border:2px solid #fff;border-radius:50%;background:var(--pink);color:#fff;font:900 22px/1 inherit;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0 0 3px;box-shadow:0 3px 10px rgba(0,0,0,.5);animation:lrwNudge 1.6s ease-in-out 3}\
@keyframes lrwNudge{50%{transform:translateX(-4px)}}\
.lrw-mpu .lrw-nav.n{animation:none}\
.lrw-mpu .lrw-nav.p{left:4px}.lrw-mpu .lrw-nav.n{right:4px}.lrw-mpu .lrw-nav[hidden]{display:none}\
.lrw-mpu .lrw-hint{position:absolute;left:6px;top:6px;z-index:3;background:rgba(0,0,0,.6);border-radius:6px;padding:2px 6px;font-size:10px;font-weight:800}\
.lrw-mpu .lrw-date{position:absolute;top:6px;right:6px;z-index:3;background:rgba(0,0,0,.6);border-radius:6px;padding:2px 6px;font-size:10px;font-weight:900}\
.lrw-mpu{position:relative;width:300px;height:250px;overflow:hidden;border-radius:10px;background:radial-gradient(120% 90% at 50% 0,#3a0f2a,#16171a 70%);display:flex;flex-direction:column;padding:8px;gap:6px}\
.lrw-mpu>canvas.lrw-snow{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\
.lrw-mpu .lrw-logo{position:relative;font-size:15px;text-align:center}\
.lrw-mpu .lrw-door{position:relative;flex:1 1 auto;min-height:0;aspect-ratio:auto;width:100%;border-radius:8px}\
.lrw-mpu .lrw-cap{font-size:11px;padding:18px 8px 6px}\
.lrw-mpu .lrw-type{font-size:9px}\
.lrw-mpu .lrw-ad{margin:0;border-radius:8px;flex:0 0 auto}\
.lrw-mpu .lrw-ad-main{gap:8px;padding:5px 6px 5px 9px}\
.lrw-mpu .lrw-ad-logo{height:10px}\
.lrw-mpu .lrw-ad-txt{font-size:8px;line-height:1.1}\
.lrw-mpu .lrw-ad-txt b{font-size:11px}\
.lrw-mpu .lrw-ad-ball{display:none}\
.lrw-mpu .lrw-ad-go{width:22px;height:22px}\
.lrw-mpu .lrw-ad-go svg{width:11px;height:11px}\
.lrw-mpu .lrw-ad{background:#0055ff}\
.lrw-mpu .lrw-ad-go{background:#01143c}\
.lrw-mpu .lrw-ad-sep{background:rgba(255,255,255,.35)}\
.lrw-mpu .lrw-ad-txt{opacity:1}\
.lrw-mpu .lrw-ad-legal{justify-content:center;padding:2px 9px;gap:5px;font-size:7.5px;background:#01143c}\
.lrw-mpu .lrw-ad-eeep{width:12px;height:12px;border-radius:2px}\
.lrw-mpu .lrw-soon{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-weight:900;text-transform:uppercase;font-size:13px;letter-spacing:.5px}\
.lrw-mpu .lrw-soon b{font-size:34px;color:var(--pink)}\
@media(max-width:520px){.lrw-ad-txt b{font-size:14px}.lrw-ad-legal{font-size:8px}}\
.lrw-snow{position:absolute;inset:0;pointer-events:none;z-index:1}\
.lrw-modal{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(8,8,12,.82);backdrop-filter:blur(6px);opacity:0;transition:opacity .25s}\
.lrw-modal.on{opacity:1}\
.lrw-panel{position:relative;width:min(760px,100%);max-height:100%;overflow:auto;border-radius:22px;padding:22px;background:radial-gradient(120% 90% at 50% 0%,#3d0b25 0%,#16171a 60%);border:1px solid rgba(255,43,110,.35);transform:translateY(20px) scale(.97);transition:transform .3s cubic-bezier(.2,.9,.3,1.2)}\
.lrw-modal.on .lrw-panel{transform:none}\
.lrw-x{position:absolute;top:12px;right:14px;background:none;border:0;color:#fff;font-size:28px;cursor:pointer;opacity:.7;z-index:3}\
.lrw-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:16px 0}\
.lrw-door.is-final{grid-column:1/-1;aspect-ratio:auto;height:clamp(150px,26vw,230px)}\
.lrw-door.is-final .lrw-cap{font-size:15px;padding:30px 14px 12px}\
@media(max-width:767px){.lrw-strip{margin:12px 10px;padding:14px 14px 10px;border-radius:14px}.lrw-cta{padding:9px 14px;font-size:13px}}\
@media(max-width:520px){.lrw-grid{gap:7px}.lrw-logo{font-size:19px}.lrw-panel{padding:16px}.lrw-head{gap:10px}.lrw-cta{margin-left:0;width:100%}.lrw-ad-main{gap:10px;padding:9px 10px 9px 12px}.lrw-ad-logo{height:12px}.lrw-ad-ball{width:28px;height:36px}.lrw-ad-sep{display:none}.lrw-ad-txt{font-size:10px}.lrw-ad-txt b{font-size:12px;line-height:1.15}.lrw-ad-go{width:30px;height:30px}}\
.lrw-door{position:relative;aspect-ratio:3/4;border-radius:12px;overflow:hidden;background:#222 center/cover no-repeat;border:1px solid rgba(255,255,255,.12);cursor:pointer;user-select:none;-webkit-user-select:none;touch-action:none}\
.lrw-door .lrw-cap{position:absolute;left:0;right:0;bottom:0;padding:22px 7px 7px;font-size:10.5px;font-weight:800;line-height:1.15;background:linear-gradient(transparent,rgba(0,0,0,.9))}\
.lrw-door .lrw-type{position:absolute;top:6px;left:6px;font-size:9px;font-weight:800;letter-spacing:1px;text-transform:uppercase;background:var(--pink);padding:3px 6px;border-radius:6px}\
.lrw-door canvas{position:absolute;inset:0;width:100%;height:100%;z-index:2}\
.lrw-door.is-locked{cursor:not-allowed;background:repeating-linear-gradient(135deg,#1c1d22 0 10px,#202127 10px 20px)!important}\
.lrw-lock{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-weight:900;font-size:30px;color:rgba(255,255,255,.35)}\
.lrw-lock small{font-size:11px;letter-spacing:1px}\
.lrw-door.is-today{outline:3px solid var(--pink);outline-offset:-3px;box-shadow:0 0 26px rgba(255,43,110,.7)}\
.lrw-hint{text-align:center;font-size:13px;opacity:.75;margin-top:-4px}\
.lrw-burst{position:fixed;inset:0;pointer-events:none;z-index:2147483646}\
.lrw-zoom{position:fixed;inset:0;z-index:2147483645;overflow:hidden;transform-origin:0 0;will-change:transform;transition:transform .5s cubic-bezier(.7,0,.2,1),border-radius .5s;background:#16171a}\
.lrw-zoom .lrw-img{position:absolute;inset:0;background:#000 center/cover no-repeat;transition:opacity .3s .3s}\
.lrw-zoom.full .lrw-img{opacity:.22}\
.lrw-zoom .lrw-go{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:0 8vw;text-align:center;opacity:0;transition:opacity .25s .35s}\
.lrw-zoom.full .lrw-go{opacity:1}\
.lrw-go .lrw-logo{font-size:clamp(22px,4vw,40px);animation:lrwBeat 1s ease-in-out infinite}\
.lrw-go p{margin:0;font-weight:800;font-size:clamp(15px,2.4vw,24px);line-height:1.2;max-width:900px}\
.lrw-go i{display:block;width:120px;height:3px;border-radius:3px;background:rgba(255,255,255,.15);overflow:hidden;position:relative}\
.lrw-go i::after{content:"";position:absolute;inset:0;width:40%;background:var(--pink);animation:lrwLoad 1s linear infinite}\
@keyframes lrwBeat{50%{transform:scale(1.06)}}\
@keyframes lrwLoad{from{transform:translateX(-100%)}to{transform:translateX(250%)}}\
';

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- snow ---------- */
  function snow(canvas) {
    var ctx = canvas.getContext('2d'), flakes = [], w, h;
    function size() { w = canvas.width = canvas.offsetWidth; h = canvas.height = canvas.offsetHeight; }
    size(); if (window.ResizeObserver) new ResizeObserver(size).observe(canvas); else addEventListener('resize', size);
    for (var i = 0; i < 40; i++) flakes.push({ x: Math.random(), y: Math.random(), r: Math.random() * 2 + .6, s: Math.random() * .4 + .15 });
    (function tick() {
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = 'rgba(255,255,255,.55)';
      flakes.forEach(function (f) { f.y += f.s / h * 3; f.x += Math.sin(f.y * 20) * .0006; if (f.y > 1) f.y = -.02; ctx.beginPath(); ctx.arc(f.x * w, f.y * h, f.r, 0, 7); ctx.fill(); });
      requestAnimationFrame(tick);
    })();
  }

  /* ---------- sounds (synth, no files) ---------- */
  var AC;
  function blip(freq, dur, type, vol) {
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      var o = AC.createOscillator(), g = AC.createGain();
      o.type = type || 'triangle'; o.frequency.value = freq; g.gain.value = vol || .05;
      g.gain.exponentialRampToValueAtTime(.0001, AC.currentTime + dur);
      o.connect(g).connect(AC.destination); o.start(); o.stop(AC.currentTime + dur);
    } catch (e) {}
  }
  function jingle() { [784, 988, 1175, 1568].forEach(function (f, i) { setTimeout(function () { blip(f, .35, 'triangle', .07); }, i * 90); }); }

  /* ---------- strip (pinned on the home page) ---------- */
  function buildStrip(mount) {
    var d = CONFIG.days, idx = d.findIndex(function (x) { return x.date === TODAY; });
    var started = TODAY >= d[0].date, ended = TODAY > d[d.length - 1].date;

    var root = el('section', 'lrw lrw-strip');
    var c = el('canvas', 'lrw-snow'); root.appendChild(c);
    var head = el('div', 'lrw-head', LOGO_HTML);
    var cta = el('button', 'lrw-cta', started && !ended ? 'Ξύσε το σημερινό' : 'Δες το calendar');
    cta.onclick = function () { openModal(); };
    head.appendChild(cta); root.appendChild(head);

    var row = el('div', 'lrw-row');
    d.forEach(function (day) {
      var s = state(day), m = el('div', 'lrw-mini is-' + s + (isOpened(day) ? ' is-open' : ''), '<span>' + dayNum(day) + '</span><small>ΔΕΚ</small>');
      if (isOpened(day)) m.style.backgroundImage = 'url("' + day.img + '")';
      if (s !== 'locked') m.onclick = function () { openModal(day.date); };
      row.appendChild(m);
    });
    var rw = el('div', 'lrw-rowwrap');
    var ARR = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';
    var aL = el('button', 'lrw-arr l', ARR), aR = el('button', 'lrw-arr r', ARR);
    aL.setAttribute('aria-label', 'Προηγούμενες μέρες'); aR.setAttribute('aria-label', 'Επόμενες μέρες');
    aR.querySelector('svg').style.transform = 'scaleX(-1)';
    function glide(by) {
      var from = row.scrollLeft, to = Math.max(0, Math.min(row.scrollWidth - row.clientWidth, from + by)), t0 = performance.now(), D = 320;
      (function step(now) { var k = Math.min(1, (now - t0) / D); row.scrollLeft = from + (to - from) * (1 - Math.pow(1 - k, 3)); if (k < 1) requestAnimationFrame(step); })(t0);
      setTimeout(function () { row.scrollLeft = to; arrows(); }, D + 80); // lands even if animation frames are paused
    }
    aL.onclick = function () { glide(-row.clientWidth * .7); };
    aR.onclick = function () { glide(row.clientWidth * .7); };
    function arrows() { aL.hidden = row.scrollLeft < 4; aR.hidden = row.scrollLeft + row.clientWidth > row.scrollWidth - 4; }
    row.addEventListener('scroll', arrows);
    if (window.ResizeObserver) new ResizeObserver(arrows).observe(row);
    // mouse wheel scrolls the row sideways
    row.addEventListener('wheel', function (e) {
      if (row.scrollWidth <= row.clientWidth || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      var before = row.scrollLeft; row.scrollLeft += e.deltaY;
      if (row.scrollLeft !== before) e.preventDefault();
    }, { passive: false });
    // drag with the mouse (touch already scrolls natively)
    var dragX = null, startLeft = 0, moved = false;
    row.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') return; dragX = e.clientX; startLeft = row.scrollLeft; moved = false; });
    addEventListener('pointermove', function (e) {
      if (dragX === null) return; var dx = e.clientX - dragX;
      if (Math.abs(dx) > 4) { moved = true; row.classList.add('dragging'); }
      if (moved) row.scrollLeft = startLeft - dx;
    });
    addEventListener('pointerup', function () { dragX = null; row.classList.remove('dragging'); });
    row.addEventListener('click', function (e) { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
    rw.appendChild(aL); rw.appendChild(row); rw.appendChild(aR);
    root.appendChild(rw);
    root.appendChild(adBar());
    var wrap = el('div', 'lrw-wrap ' + (CONFIG.containerClass || ''));
    wrap.appendChild(root);
    mount.innerHTML = ''; mount.appendChild(wrap);
    snow(c);
    var t = row.querySelector('.is-today');
    if (t) row.scrollLeft = t.offsetLeft - 60;
    arrows();
  }

  function adBar(shortLegal) {
    var s = CONFIG.sponsor;
    var a = el('a', 'lrw-ad',
      '<span class="lrw-ad-main"><img class="lrw-ad-logo" alt="Stoiximan" src="' + s.logo + '"><span class="lrw-ad-sep"></span>' +
      '<span class="lrw-ad-txt">' + esc(s.lead) + '<b>' + esc(s.text) + '</b></span>' +
      '<svg class="lrw-ad-ball" viewBox="0 0 40 50" aria-hidden="true"><defs><radialGradient id="lrwBall" cx="35%" cy="38%" r="70%"><stop offset="0" stop-color="#6fa2ff"/><stop offset=".45" stop-color="#1f5cff"/><stop offset="1" stop-color="#0a2fa8"/></radialGradient><linearGradient id="lrwCap" x1="0" x2="1"><stop offset="0" stop-color="#8a5a14"/><stop offset=".5" stop-color="#ffd76a"/><stop offset="1" stop-color="#8a5a14"/></linearGradient></defs><path d="M17 6a3 3 0 1 1 6 0" fill="none" stroke="url(#lrwCap)" stroke-width="2"/><rect x="14" y="6" width="12" height="7" rx="1.5" fill="url(#lrwCap)"/><circle cx="20" cy="31" r="17.5" fill="url(#lrwBall)"/><ellipse cx="13" cy="23" rx="5" ry="3.2" fill="#fff" opacity=".45" transform="rotate(-35 13 23)"/></svg>' +
      '<span class="lrw-ad-go"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></span>' +
      '<span class="lrw-ad-legal"><img class="lrw-ad-eeep" alt="ΕΕΕΠ" src="' + s.eeep + '"><span>' + esc(shortLegal ? s.legalShort : s.legal) + '</span></span>');
    a.href = CONFIG.sponsor.url; a.target = '_blank'; a.rel = 'noopener sponsored';
    return a;
  }

  /* ---------- modal with the 16 doors ---------- */
  function openModal(focusDate) {
    var modal = el('div', 'lrw lrw-modal'), panel = el('div', 'lrw-panel');
    var x = el('button', 'lrw-x', '×'); x.onclick = close;
    modal.onclick = function (e) { if (e.target === modal) close(); };
    function close() { modal.classList.remove('on'); setTimeout(function () { modal.remove(); refresh(); }, 250); }
    addEventListener('keydown', function k(e) { if (e.key === 'Escape') { close(); removeEventListener('keydown', k); } });

    panel.appendChild(x);
    panel.appendChild(el('div', '', LOGO_HTML));
    var grid = el('div', 'lrw-grid');
    CONFIG.days.forEach(function (day, i) { var dd = door(day); if (i === CONFIG.days.length - 1 && CONFIG.days.length % 4 === 1) dd.classList.add('is-final'); grid.appendChild(dd); });
    warmImages();
    panel.appendChild(grid);
    panel.appendChild(el('div', 'lrw-hint', 'Ξύσε με το δάχτυλο ή το ποντίκι. Κάθε μέρα ανοίγει ένα καινούριο.'));
    panel.appendChild(el('div', '', '<div style="height:12px"></div>'));
    panel.appendChild(adBar());
    modal.appendChild(panel); document.body.appendChild(modal);
    requestAnimationFrame(function () { modal.classList.add('on'); });
    if (focusDate) { var f = grid.querySelector('[data-date="' + focusDate + '"]'); if (f) setTimeout(function () { f.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 300); }
  }

  function door(day) {
    var s = state(day), d = el('div', 'lrw-door is-' + s);
    d.dataset.date = day.date;
    if (s === 'locked') {
      d.appendChild(el('div', 'lrw-lock', LOCK_SVG + '<small>' + dayNum(day) + ' ' + MONTHS[+day.date.slice(5, 7)].toUpperCase() + '</small>'));
      d.onclick = function () { blip(140, .15, 'square', .04); d.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'translateX(0)' }], { duration: 250 }); };
      return d;
    }
    d.style.backgroundImage = 'url("' + day.img + '")';
    d.appendChild(el('div', 'lrw-type', esc(day.type)));
    d.appendChild(el('div', 'lrw-cap', esc(day.title)));
    if (isOpened(day) && /video/i.test(day.type)) d.appendChild(el('div', 'lrw-play', '<svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="#fff"/></svg>'));
    if (isOpened(day)) { d.onpointerenter = function () { prefetch(day.url); }; d.onclick = function () { prefetch(day.url); launch(d, day); }; return d; }
    requestAnimationFrame(function () { scratchCover(d, day); });
    return d;
  }

  /* ---------- scratch layer ---------- */
  function scratchCover(doorEl, day) {
    var c = document.createElement('canvas'), r = doorEl.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    c.width = r.width * dpr; c.height = r.height * dpr; doorEl.appendChild(c);
    var x = c.getContext('2d'); x.scale(dpr, dpr);
    var w = r.width, h = r.height;
    var g = x.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#ff2b6e'); g.addColorStop(.5, '#b0124a'); g.addColorStop(1, '#ff7a3d');
    x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.globalAlpha = .18; x.fillStyle = '#fff';
    for (var i = 0; i < 40; i++) { x.beginPath(); x.arc(Math.random() * w, Math.random() * h, 1 + Math.random() * 2.5, 0, 7); x.fill(); }
    x.globalAlpha = 1; x.textAlign = 'center'; x.fillStyle = '#fff';
    x.font = '900 ' + Math.round(Math.min(w * .42, h * .42)) + 'px ' + getComputedStyle(doorEl).fontFamily;
    x.fillText(dayNum(day), w / 2, h * .52);
    x.font = '800 ' + Math.round(Math.min(w * .1, h * .1)) + 'px ' + getComputedStyle(doorEl).fontFamily;
    x.fillText(state(day) === 'today' ? 'ΞΥΣΕ ΜΕ' : 'ΤΟ ΕΧΑΣΕΣ;', w / 2, h * .7);
    x.fillText(state(day) === 'today' ? '✦ ΣΗΜΕΡΑ ✦' : 'ΞΥΣΕ ΤΟ', w / 2, h * .8);
    x.globalCompositeOperation = 'destination-out';

    var down = false, last = null, moves = 0, done = false;
    function pt(e) { var b = c.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; }
    function scratch(p) {
      x.lineWidth = w * .22; x.lineCap = 'round'; x.lineJoin = 'round';
      x.beginPath(); x.moveTo((last || p).x, (last || p).y); x.lineTo(p.x, p.y); x.stroke(); last = p;
      if (++moves % 4 === 0) { blip(1800 + Math.random() * 1500, .03, 'sawtooth', .012); if (cleared() > .5) finish(); }
    }
    function cleared() {
      var d = x.getImageData(0, 0, c.width, c.height).data, n = 0, t = 0;
      for (var i = 3; i < d.length; i += 64) { t++; if (d[i] === 0) n++; }
      return n / t;
    }
    function finish() {
      if (done) return; done = true; down = false;
      c.style.transition = 'opacity .35s'; c.style.opacity = 0;
      setTimeout(function () { c.remove(); }, 400);
      markOpened(day.date); jingle(); burst(doorEl);
      setTimeout(function () { launch(doorEl, day); }, 300);
    }
    c.addEventListener('pointerdown', function (e) { prefetch(day.url); down = true; last = null; c.setPointerCapture(e.pointerId); scratch(pt(e)); });
    c.addEventListener('pointermove', function (e) { if (down) scratch(pt(e)); });
    c.addEventListener('pointerup', function () { down = false; });
    c.addEventListener('pointercancel', function () { down = false; });
  }

  var warmed = false;
  function warmImages() {
    if (warmed) return; warmed = true;
    CONFIG.days.forEach(function (d) { var im = new Image(); im.decoding = 'async'; im.src = d.img; if (im.decode) im.decode().catch(function () {}); });
  }

  /* ---------- warm up the target page while the user scratches ---------- */
  var prefetched = {};
  function prefetch(url) {
    if (prefetched[url]) return; prefetched[url] = 1;
    var l = document.createElement('link'); l.rel = 'prefetch'; l.href = url; document.head.appendChild(l);
  }

  /* ---------- confetti / snow burst ---------- */
  function burst(fromEl) {
    var c = el('canvas', 'lrw-burst'); document.body.appendChild(c);
    c.width = innerWidth; c.height = innerHeight;
    var x = c.getContext('2d'), b = fromEl.getBoundingClientRect(), cx = b.left + b.width / 2, cy = b.top + b.height / 2;
    var cols = [PINK, GOLD, '#fff', '#7ee0ff'], ps = [];
    for (var i = 0; i < 90; i++) { var a = Math.random() * 6.28, v = 3 + Math.random() * 9; ps.push({ x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4, s: 3 + Math.random() * 5, c: cols[i % 4], r: Math.random() * 6, life: 1 }); }
    (function tick() {
      x.clearRect(0, 0, c.width, c.height); var alive = 0;
      ps.forEach(function (p) { if (p.life <= 0) return; alive++; p.x += p.vx; p.y += p.vy; p.vy += .35; p.vx *= .98; p.r += .2; p.life -= .014;
        x.save(); x.globalAlpha = Math.max(p.life, 0); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * .6); x.restore(); });
      if (alive) requestAnimationFrame(tick); else c.remove();
    })();
  }

  /* ---------- open the content page with a zoom ---------- */
  function launch(doorEl, day, stay) {
    // FLIP: a full-screen layer starts scaled down onto the door and grows with transform only,
    // so the animation keeps running on the compositor while the next page loads.
    var b = doorEl.getBoundingClientRect(), W = innerWidth, H = innerHeight;
    var z = el('div', 'lrw lrw-zoom', '<div class="lrw-img"></div><div class="lrw-go">' + LOGO_HTML + '<p>' + esc(day.title) + '</p><i></i></div>');
    z.querySelector('.lrw-img').style.backgroundImage = 'url("' + day.img + '")';
    z.style.transition = 'none';
    z.style.transform = 'translate(' + b.left + 'px,' + b.top + 'px) scale(' + (b.width / W) + ',' + (b.height / H) + ')';
    z.style.borderRadius = '60px';
    document.body.appendChild(z);
    z.getBoundingClientRect(); // commit the start state
    z.style.transition = ''; z.style.transform = 'none'; z.style.borderRadius = '0'; z.classList.add('full');
    blip(220, .6, 'sine', .06);
    if (!stay) setTimeout(function () { go(day.url); }, 520);
  }
  // coming back with the browser's Back button: remove the cover
  addEventListener('pageshow', function (e) { if (e.persisted) { var z = document.querySelector('.lrw-zoom'); if (z) z.remove(); } });

  var CLICK = '';
  function go(url) {
    url = CLICK + (CLICK ? encodeURIComponent(url) : url);
    if (window.top !== window) { try { window.top.location.href = url; return; } catch (e) { window.open(url, '_blank'); return; } }
    location.href = url;
  }

  /* ---------- 300x250: today's door only, same progress as the strip ---------- */
  var mpuIdx = null;
  function buildMpu(mount) {
    mount.innerHTML = '';
    var box = el('div', 'lrw lrw-mpu'), days = CONFIG.days, first = days[0];
    var sn = el('canvas', 'lrw-snow'); box.appendChild(sn);
    box.appendChild(el('div', '', LOGO_HTML));
    var avail = days.filter(function (d) { return d.date <= TODAY; }); // today and the days before it, never the future
    if (!avail.length) {
      box.appendChild(el('div', 'lrw-door lrw-soon', 'Ξεκινάει<b>' + dayNum(first) + ' ' + MONTHS[+first.date.slice(5, 7)].toUpperCase() + '</b>'));
    } else {
      if (mpuIdx == null || mpuIdx >= avail.length) mpuIdx = avail.length - 1;
      var day = avail[mpuIdx], stage = el('div', 'lrw-stage'), d = door(day);
      stage.appendChild(d);
      stage.appendChild(el('div', 'lrw-date', dayNum(day) + ' ' + MONTHS[+day.date.slice(5, 7)].toUpperCase()));
      var p = el('button', 'lrw-nav p', '‹'), n = el('button', 'lrw-nav n', '›');
      p.setAttribute('aria-label', 'Προηγούμενη μέρα'); n.setAttribute('aria-label', 'Επόμενη μέρα');
      p.hidden = mpuIdx === 0; n.hidden = mpuIdx === avail.length - 1;
      p.onclick = function () { mpuIdx--; blip(600, .05, 'triangle', .04); buildMpu(mount); };
      n.onclick = function () { mpuIdx++; blip(700, .05, 'triangle', .04); buildMpu(mount); };
      stage.appendChild(p); stage.appendChild(n);
      box.appendChild(stage);
    }
    var ad = adBar(true); if (CLICK) ad.href = CLICK + encodeURIComponent(CONFIG.sponsor.url); box.appendChild(ad);
    mount.appendChild(box);
    snow(sn); warmImages();
  }

  /* ---------- boot ---------- */
  var mountEl;
  var mpuEl;
  function refresh() { if (mountEl) buildStrip(mountEl); if (mpuEl) buildMpu(mpuEl); }
  // another frame/tab of the same site scratched a door: redraw
  addEventListener('storage', function (e) { if (e.key === CONFIG.storageKey) refresh(); });
  function boot() {
    var st = el('style'); st.textContent = css; document.head.appendChild(st);
    ['https://luben.tv', 'https://cdnv2.luben.tv'].forEach(function (h) { if (location.origin === h) return; var l = el('link'); l.rel = 'preconnect'; l.href = h; document.head.appendChild(l); });
    mountEl = document.getElementById('luben-rewind');
    mpuEl = document.getElementById('luben-rewind-mpu');
    if (mountEl) buildStrip(mountEl);
    if (mpuEl) { CLICK = mpuEl.getAttribute('data-click') || ''; if (CLICK.indexOf('%%') === 0) CLICK = ''; buildMpu(mpuEl); }
  }
  window.LubenRewind = { open: openModal,
    _transition: TEST ? function (i) { var d = document.querySelector('.lrw-door[data-date="' + CONFIG.days[i].date + '"]'); launch(d, CONFIG.days[i], true); } : undefined, mount: function (node) { mountEl = node; buildStrip(node); } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
