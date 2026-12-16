/* LUBEN REWIND CALENDAR 2026 — self-contained widget.
   Embed: <div id="luben-rewind"></div> + <script src="luben-rewind.js" defer></script>
   Live: the day opens at 00:00 Athens time, later days stay locked, scratched doors are kept in localStorage.
   Test switches (?rewindToday=YYYY-MM-DD, ?rewindTest=1) work only on localhost / 127.0.0.1 / *.github.io
   or when CONFIG.preview is true, so nobody can open future days on luben.tv. */
(function () {
  'use strict';

  var CONFIG = {
    sponsor: {
      text: 'Christmas Calendar', // ΕΕΕΠ: no call to action (no «Δες εδώ», no arrow)
      copy: 'Κάθε μέρα κι ένα νέο χριστουγεννιάτικο δώρο*!',
      terms: '*Ισχύουν όροι και προϋποθέσεις.',
      // Stoiximan tracking link (affiliate)
      url: 'https://stx-track.com/C.ashx?btag=a_1150453b_1015353c_&affid=1050004&siteid=1150453&adid=1015353&c=',
      // exact line from the footer of the Stoiximan Christmas Calendar page
      legal: '21+ | ΑΡΜΟΔΙΟΣ ΡΥΘΜΙΣΤΗΣ ΕΕΕΠ | ΚΙΝΔΥΝΟΣ ΕΘΙΣΜΟΥ & ΑΠΩΛΕΙΑΣ ΠΕΡΙΟΥΣΙΑΣ | ΕΟΠΑΕ - ΓΡΑΜΜΗ ΣΥΜΒΟΥΛΕΥΤΙΚΗΣ: 1114 | ΠΑΙΞΕ ΥΠΕΥΘΥΝΑ',
      legalShort: '21+ | ΠΑΙΞΕ ΥΠΕΥΘΥΝΑ',
      eeep: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 361.18 361.18%22%3E%3Cpath d=%22M17.86,2S2,2,2,17.86v325.46s0,15.86,15.86,15.86h325.46s15.86,0,15.86-15.86V17.86s0-15.86-15.86-15.86H17.86Z%22 fill=%22none%22 stroke=%22%23fff%22 stroke-width=%224%22/%3E%3Cpath d=%22M156.66,80.3H56.55c-5.43,0-9.87-4.44-9.87-9.87s4.44-9.87,9.87-9.87h100.11c5.43,0,9.87,4.44,9.87,9.87S162.09,80.3,156.66,80.3%22 fill=%22%23fff%22/%3E%3Cpath d=%22M156.64,143.35h-79.23c-5.98,0-10.88-4.9-10.88-10.88s4.9-10.88,10.88-10.88h1.64s47.58,0,47.58,0c5.44,0,9.89-4.45,9.89-9.89s-4.45-9.89-9.89-9.89H56.57c-5.44,0-9.89,4.45-9.89,9.89v41.54c0,5.43,4.45,9.89,9.89,9.89h100.28c5.43,0,9.68-4.46,9.68-9.89S162.08,143.35,156.64,143.35%22 fill=%22%23fff%22/%3E%3Cpath d=%22M296.63,198.05h-84.11c-5.43,0-9.87,4.45-9.87,9.88v82.82c0,5.43,4.44,9.87,9.87,9.87s9.87-4.44,9.87-9.87v-72.95h64.37v72.95c0,5.43,4.44,9.87,9.87,9.87s9.87-4.44,9.87-9.87v-82.82C306.5,202.5,302.06,198.05,296.63,198.05%22 fill=%22%23fff%22/%3E%3Cpath d=%22M156.66,217.8H56.55c-5.43,0-9.87-4.45-9.87-9.87s4.44-9.88,9.87-9.88h100.11c5.43,0,9.87,4.45,9.87,9.88S162.09,217.8,156.66,217.8%22 fill=%22%23fff%22/%3E%3Cpath d=%22M156.64,280.84h-79.23c-5.98,0-10.88-4.9-10.88-10.88s4.9-10.87,10.88-10.87h1.64s47.58,0,47.58,0c5.44,0,9.89-4.46,9.89-9.9s-4.45-9.89-9.89-9.89H56.57c-5.44,0-9.89,4.46-9.89,9.89v41.54c0,5.44,4.45,9.89,9.89,9.89h100.28c5.43,0,9.68-4.45,9.68-9.89S162.08,280.84,156.64,280.84%22 fill=%22%23fff%22/%3E%3Cpath d=%22M304.63,143.38h-100.11c-5.43,0-9.87,4.45-9.87,9.87s4.44,9.88,9.87,9.88h100.11c5.43,0,9.87-4.45,9.87-9.88S310.06,143.38,304.63,143.38%22 fill=%22%23fff%22/%3E%3Cpath d=%22M304.61,80.34h-79.23c-5.98,0-10.88,4.9-10.88,10.88s4.9,10.87,10.88,10.87h1.64s47.58,0,47.58,0c5.44,0,9.89,4.46,9.89,9.9s-4.45,9.89-9.89,9.89h-70.06c-5.44,0-9.89-4.46-9.89-9.89v-41.54c0-5.44,4.45-9.89,9.89-9.89h100.28c5.43,0,9.68,4.45,9.68,9.89S310.05,80.34,304.61,80.34%22 fill=%22%23fff%22/%3E%3C/svg%3E', // ΕΕΕΠ logo from the footer of the Stoiximan Christmas Calendar page (assets/eeep-logo-color.png)
      logo: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22108%22 height=%2216%22 viewBox=%220 0 108 16%22 fill=%22none%22%3E%3Cpath d=%22M59.9425 15.6575H55.51V3.4255H59.9425V15.6575ZM39.9419 3.4255H35.5094V15.6575H39.9419V3.4255ZM39.9419 0.916607H35.5094V2.58181H39.9419V0.916607ZM59.9425 0.916607H55.51V2.58181H59.9425V0.916607ZM34.5431 9.54189C34.5431 13.3209 31.8449 15.9571 27.9133 15.9571C23.9816 15.9571 21.2834 13.3209 21.2834 9.54189C21.2834 5.84354 23.896 3.12378 27.9133 3.12595C31.9305 3.12378 34.5431 5.84354 34.5431 9.54189ZM30.1971 9.52736C30.1971 7.89958 29.4215 6.66363 27.9132 6.66363C26.4049 6.66363 25.6293 7.89958 25.6293 9.52736C25.6293 11.1551 26.3764 12.3911 27.9132 12.3911C29.45 12.3911 30.1971 11.1551 30.1971 9.52736ZM77.3459 3.12595C75.1296 3.12595 73.9802 4.675 73.2076 7.02973V7.02849C73.2076 4.9744 71.9539 3.12595 69.7636 3.12595C67.5476 3.12595 66.3982 4.67447 65.6256 7.02849V3.4255H61.1932V15.6575H65.6256V11.2894C65.6295 8.77698 66.7545 7.30558 67.6812 7.30558C68.3981 7.30558 68.7751 7.77975 68.7751 8.85619V15.6575H73.2076V11.3023C73.2076 8.78194 74.3352 7.30558 75.2635 7.30558C75.9804 7.30558 76.3575 7.77975 76.3575 8.85619V15.6575H80.7899V7.02849C80.7899 4.9744 79.5363 3.12595 77.3459 3.12595ZM20.7782 11.9924C20.5652 12.1033 20.3284 12.1428 20.0799 12.1428C19.4586 12.1428 18.93 11.7734 18.93 10.9815V5.79999H20.8769V3.4255H18.93V0.916607L14.4975 1.60289V11.6523C14.4975 14.535 16.1738 15.9571 18.6523 15.9571C19.6406 15.9571 21.0305 15.54 21.6172 15.0848L20.7782 11.9924ZM93.835 8.56488V15.6575H89.4025V13.6094C88.6656 14.9292 87.4256 15.9571 85.5957 15.9571C83.3608 15.9571 81.6693 14.4126 81.6693 12.0121C81.6693 9.53223 83.5833 8.06009 85.9505 8.06009C87.7521 8.06009 89.0654 8.74289 89.4025 9.00147C89.4025 7.54341 88.2367 6.77705 86.5236 6.77705C85.2991 6.77705 84.0158 7.39969 83.4524 7.80763L82.5384 4.4387C84.0015 3.58646 85.8903 3.12595 87.8994 3.12595C91.5254 3.12595 93.835 5.15375 93.835 8.56488ZM89.4025 10.2906C88.9202 10.0727 88.3533 9.90061 87.6413 9.90061C86.7019 9.90061 85.8904 10.5381 85.8904 11.5678C85.8904 12.4676 86.6521 13.0534 87.4539 13.0534C88.9715 13.0534 89.4025 11.5188 89.4025 10.2906ZM9.16886 5.59754C7.79616 5.59754 6.53786 6.24846 6.07524 7.08034H6.81673C8.32535 7.08034 9.15274 8.01963 9.15274 9.23179C9.15274 10.8377 7.48548 11.8994 5.27745 11.8994C3.95503 11.8994 2.16547 11.4566 1.12387 10.7772L0 14.9198C1.55515 15.6372 3.67799 15.9571 5.31628 15.9571C10.4916 15.9571 13.531 13.3945 13.531 10.1291C13.531 7.32431 11.5565 5.59754 9.16886 5.59754ZM47.7259 7.42164C45.8214 7.42164 45.2587 5.13535 45.4378 3.4255H40.9083C40.7146 6.01361 41.8123 8.64452 44.3017 9.82163C44.3017 9.82163 41.6712 10.9815 40.9083 15.6575H45.4378C45.6542 13.4138 46.7622 11.9062 47.7259 11.1863C48.6896 11.9062 49.7977 13.4138 50.014 15.6575H54.5436C53.7806 10.9815 51.1502 9.82163 51.1502 9.82163C53.6395 8.64452 54.7372 6.01361 54.5436 3.4255H50.014C50.1931 5.13535 49.6304 7.42164 47.7259 7.42164ZM103.656 3.12595C101.44 3.12595 100.291 4.67447 99.5181 7.02849V3.4255H95.0856V15.6575H99.5181V11.2894C99.522 8.77698 100.647 7.30558 101.574 7.30558C102.29 7.30558 102.668 7.77975 102.668 8.85619V15.6575H107.1V7.02849C107.1 4.9744 105.846 3.12595 103.656 3.12595ZM4.36211 10.3595C5.73481 10.3595 6.99311 9.70859 7.45573 8.87671H6.71423C5.20562 8.87671 4.37822 7.93742 4.37822 6.72526C4.37822 5.11938 6.04549 4.05768 8.25351 4.05768C9.57593 4.05768 11.3655 4.50049 12.4071 5.17981L13.531 1.03727C11.9758 0.319877 9.85297 0 8.21469 0C3.03935 0 2.4633e-06 2.56254 2.4633e-06 5.82792C2.4633e-06 8.63274 1.97452 10.3595 4.36211 10.3595Z%22 fill=%22white%22/%3E%3C/svg%3E' // white wordmark, inlined from assets/stoiximan-logo-white.svg
    },
    // folder with stx-vortex.json, lottie_light.min.js, stx-logo-sprite.png, StoiximanSans-Bold.woff2
    // default: the assets/ folder next to luben-rewind.js
    assetBase: null,
    preview: false, // true = allow the test switches on any host (staging); keep false on luben.tv
    storageKey: 'lubenRewind2026',
    containerClass: 'container', // luben.tv home sections use .container (max 980px, centered)
    days: [
      {date: "2026-12-16", type: "Video", title: "Η μετεωρολόγος του MEGA έπαθε ERROR και εγκατέλειψε στα μισά", url: "https://luben.tv/video/i-meteorologos-tou-mega-epathe-error-kai-egkate-268672", img: "https://cdnv2.luben.tv/uploads/2026/03/swm-69bd7cdc1871b-159-1.jpg", line: ""},
      {date: "2026-12-17", type: "Video", title: "Τα σαγόνια του ΛΑΓΟΚΕΦΑΛΟΥ [Official Trailer]", url: "https://luben.tv/video/ta-sagonia-tou-lagokefalou-official-trailer-273171", img: "https://cdnv2.luben.tv/uploads/2026/06/swm-6a5e37bb7d1cc-11111.jpg", line: ""},
      {date: "2026-12-18", type: "Video", title: "ΡΟΥΦΣ ΤΟΥ STAR ΚΑΤΑΔΙΔΟΥΝ ΠΟΙΟΣ ΠΕΡΝΑΕΙ ΧΩΡΙΣ ΕΙΣΙΤΗΡΙΟ ΣΤΟΝ ΗΣΑΠ", url: "https://luben.tv/video/roufs-tou-star-katadidoun-poios-pernaei-ch-272314", img: "https://i.ytimg.com/vi/rR4Bc7YHZIQ/maxresdefault.jpg", line: ""},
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
  var SCRIPT_SRC = (document.currentScript && document.currentScript.src) || '';
  function asset(f) { return (CONFIG.assetBase || SCRIPT_SRC.replace(/[^\/]*$/, '') + 'assets/') + f; }
  // Stoiximan S (white, from their vector logo) as the scratching cursor, inline so it shows at once
  var STX_CURSOR = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAGjElEQVR42qVXX0xT7Rn/vafllP4Ba/8oCmZiaBUlUFMXL8bCdmE+l3Cx70JDTFz48pFiZPOCcCFZYurcwi5MusxpPtBdTOdgPX43mE39lES9MF8qI1ECpdBCgAlIhVOx2FPsed9dfO/50tVKy/YkTduTc57n9zzn9/ye5yX4HywYDOoIITrt/9LSEtF+V1RUMACQZZm53W7W1NSkEkIY/l8LBoM6SZJEADoAIgAjAAuAcgDbAFj5dzm/buT36f1+v16SJJExRnL9kkKBGWPk+vXrep/PJ3CHht7e3jq3211nt9tdoihaTSaTgzHGACCdTidSqdTywsLC2Orq6uL9+/cnb926tQJgA0AagAqguIr09fWV8KDWq1ev/jQcDl9fXV0Nq6qaYUVaKpVaWVhYePrixYvfSZLk8Xq9Jfkq8ZH5/X4RgPnUqVMHJicnb6mqms52TClVNzNKKc0FEwqF2gCIjx8/1heTefndu3e/SCaTc5qDLMe02ApQSlVKqZpMJuc9Hk9lwQrw4GZJklq0LFRVVbcSNNv4s2x8fPwGgHJO5O9Nn0M4we12C2fOnKlubm7+IyGEUEqpIAhCfn4yjXv/zWxCQAghACAIAqGUqkNDQ38DkGaMqYWyt87Ozg5mo89X1iKz/0AppcvLy8MA7D6fryQ3pj673Qgh7Pz58z+orKz8DAATBIHkS5sQIgDAmzdvXsbj8ZG3b9/OMcYygiCIZWVlFVardb/D4fCIolgGABMTEwNOpzN97Ngx0tfXlz97zszSe/fu/YJnSfNkThlj7NWrV09v3759AsAOLj5l/LMNwHYAzs7OzsPPnj379dra2svOzs4aAPpNycfJYQ6FQv585dfKHo1GvwawC4Cpvb3dBKCUB3ecO3duf1dXVx0HZgdgq62ttbtcLkNB0eMALOFw+Ks8AChjjCmKIjc2NrqrqqqMgUDACMDc09Pzw9HR0cDKyspLRVFW0+l0IpFITMZisb/39/d/DsDmcrkMfr9fKAaAeXR09A+MMZoNQMv+9evX/wLgDAQCxqqqKuPz58+/LKABNBaL9ZvN5p2fAvH9BafTSQGoMzMz337XSYTkzgxRFMsBCPPz8zh48KDgcDh2RaPRG5FIZEBRlBVOUqoFB4B9+/a1RCKRvywuLpaPjY3pNx06Xq+3xOPxVHL1o1ntRhljNJPJbFy+fPkzAJaLFy9aAJj49LN1d3f/SJbliRwCU1VVPzDG2PDw8G8BWHKFKF8nmB4+fPgrzoNMdkaMMba2tjZz6dKlnwBw8OAmDsbc3d3940wmo2iAtecopfT9+/dL9fX1VQWlmIuFfX5+/h+aA20GaBVRFCUxPT19d2pq6sbMzMzFhoYGc2traymAHfF4fDRXrDTwg4ODLQBKs4fRR6To7e3NtLa2ru/Zs6c1Eon8mcupQL4zAQAMBsO26urq5pqami/X19eT8XicNTQ0EACUUrqRT7wAsOrq6qMAdPF4XCg0jcmhQ4dEALb+/v7Pp6eng7IsT6TT6YSiKKuyLIfD4fBXPT09RwFYAoGA0ev1mhobG92KosjZrZszkPoK8kAD4HK5DEeOHHEAsHFR2dHV1VXX0dFxIOv9l3IxMgKoiEajX+ebFRqAsbGxPxUEwAmi7+joqHn37t34yMjI7y9cuHAUgJODyZVe57Vr1342Nzf3TSEJf/TokQ+AMZsDH/XlnTt3SpxOp9jS0vJzi8VSe/jw4dq6urpftre3j8iyHEkmk0uU0g1CiN7hcOy3Wq0HbDbbIUEQ9HxQ5TKcEUKgqmr6wYMH3wLINDU1qQW7YHl5eZh3wIdiN5/NFpK5ubl/ArDykZ9/IQkGg7qTJ08KV65cabDb7R6+WOiKWT60Dsl5nVQQBKKqqjIwMNCzd+9exWq10kLzoHx8fPzGZgvJVlYxxhgbGho6B6AsN/u8UlxfX1+VTCb/rS2TW4hJNdHSWnB9fX1xcHDwCwDb+JaNQjIshkKhtnyeC6zgubsDnZ2dHTx79mw9AEvB4NkVkCTJMzIy8pvFxcWnqVRqZSvrdyKRiE5NTf315s2bzbxlxU3LnmdLIfzsZwAgnj592n78+HG3zWbbtXPnzv0Wi2W3wWCwcvIRRVHkjY2NRDwen4jFYuG2traX/PiV9vl8dPfu3arf76dbOoQyxogkSaLf79fzLvnUQdSa5yCqkyRJDAaDumLjkUJgnjx5opucnCTbt28nnzqK83vVEydO0K0exf8Dk4vIvg3/4LsAAAAASUVORK5CYII=', STX_CURSOR2 = 'data:image/png;base64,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';
  var REDUCED = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var LOGO_HTML = '<div class="lrw-logo">LUBEN <b>REWIND</b> CALENDAR</div>';
  var LOCK_SVG = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';

  /* ---------- date (Athens time) ---------- */
  var clockOffset = 0;
  var PREVIEW = CONFIG.preview || /^(localhost|127\.0\.0\.1|\[::1\])$|\.github\.io$/.test(location.hostname);
  function todayAthens() {
    var q = PREVIEW && /[?&]rewindToday=(\d{4}-\d{2}-\d{2})/.exec(location.search);
    if (q) return q[1];
    // the time comes from the luben.tv server (Date header), not from the device clock, so changing
    // the date on the phone does not open future days; clockOffset is 0 until the server answers
    var p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Athens', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(Date.now() + clockOffset));
    return p; // YYYY-MM-DD
  }
  var TEST = PREVIEW && /[?&]rewindTest=1/.test(location.search);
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
@font-face{font-family:StoiximanSans;src:url("' + asset('StoiximanSans-Bold.woff2') + '") format("woff2");font-weight:700;font-display:swap}\
.lrw{--pink:' + PINK + ';--gold:' + GOLD + ';font-family:"Luben Web",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#fff;box-sizing:border-box}\
.lrw *{box-sizing:border-box;font-family:inherit}\
.lrw-wrap{display:block;width:100%;min-width:0}\
.lrw-strip{position:relative;overflow:hidden;border-radius:18px;margin:16px 0;padding:18px 20px 12px;max-width:100%;min-width:0;background:radial-gradient(120% 140% at 0% 0%,#4a0d2c 0%,#1d1020 45%,#121318 100%);border:1px solid rgba(255,43,110,.35);box-shadow:0 0 0 1px rgba(255,255,255,.03) inset,0 10px 40px -12px rgba(255,43,110,.45)}\
.lrw-head{display:flex;align-items:center;gap:14px;flex-wrap:wrap;position:relative;z-index:2}\
.lrw-logo{font-weight:900;font-style:italic;font-size:30px;letter-spacing:.5px;line-height:1;text-transform:uppercase}\
.lrw-logo b{color:var(--pink)}\
.lrw-logo small{display:block;font-size:11px;letter-spacing:3px;font-style:normal;color:#ffb3cb;margin-top:4px;font-weight:700}\
.lrw-cta{margin-left:auto;background:var(--pink);color:#fff;border:0;border-radius:999px;padding:11px 20px;font:inherit;font-weight:800;font-size:14px;cursor:pointer;box-shadow:0 0 22px rgba(255,43,110,.6);animation:lrwPulse 1.8s ease-in-out infinite}\
.lrw-cta:hover{filter:brightness(1.1)}\
@keyframes lrwPulse{50%{box-shadow:0 0 34px rgba(255,43,110,.95);transform:scale(1.03)}}\
.lrw-rowwrap{position:relative;z-index:2}\
.lrw-row{display:flex;gap:8px;overflow-x:auto;padding:18px 16px 18px;margin:-4px -14px -8px;position:relative;scrollbar-width:none;cursor:grab;-webkit-overflow-scrolling:touch}\
.lrw-row.dragging{cursor:grabbing}\
.lrw-arr{position:absolute;top:50%;transform:translateY(-50%);z-index:3;width:32px;height:32px;border-radius:50%;border:0;background:rgba(22,23,26,.92);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 0 0 1px rgba(255,255,255,.15),0 4px 14px rgba(0,0,0,.5);transition:opacity .2s}\
.lrw-arr:hover{background:var(--pink)}\
.lrw-arr.l{left:-6px}.lrw-arr.r{right:-6px}\
.lrw-arr[hidden]{display:flex;opacity:0;pointer-events:none}\
.lrw-row::-webkit-scrollbar{display:none}\
.lrw-mini{flex:0 0 auto;width:62px;height:74px;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:900;font-size:24px;cursor:pointer;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);transition:transform .15s;background-size:cover;background-position:center;position:relative;overflow:hidden}\
.lrw-mini small{font-size:10px;font-weight:700;opacity:.7;letter-spacing:1px}\
.lrw-mini:hover{transform:translateY(-3px)}\
.lrw-mini.is-locked{opacity:.45;cursor:default}\
.lrw-mini.is-today{background:linear-gradient(135deg,var(--pink),#0055ff) border-box;border-color:transparent;box-shadow:0 0 14px rgba(255,43,110,.75)}\
.lrw-mini.is-open:not(.is-today){background:rgba(255,43,110,.16);border-color:rgba(255,43,110,.55)}\
.lrw-mini.is-open::after{content:"";position:absolute;top:5px;right:5px;width:14px;height:14px;border-radius:50%;background:#fff url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 10 10%27%3E%3Cpath d=%27M3.5 2.5v5l4-2.5z%27 fill=%27%23ff2b6e%27/%3E%3C/svg%3E") center/10px no-repeat;box-shadow:0 1px 4px rgba(0,0,0,.4)}\
.lrw-mini.is-open span,.lrw-mini.is-open small{position:relative;z-index:1}\
.lrw-ad{position:relative;z-index:2;display:block;margin-top:4px;border-radius:12px;overflow:hidden;background:#00143c;text-decoration:none;color:#fff;transition:filter .15s}\
.lrw-ad:hover{filter:brightness(1.12)}\
.lrw-ad-main{display:flex;align-items:center;gap:12px;padding:10px 14px 10px 18px}\
.lrw-ad-col{display:flex;flex-direction:column;gap:4px;min-width:0;flex:1 1 auto}\
.lrw-ad-row{display:flex;align-items:center;gap:12px}\
.lrw-ad-anim{--h:30px;flex:0 0 auto;position:relative;height:var(--h);aspect-ratio:174/48;background:url("' + asset('stx-logo-sprite.png') + '") 0 100%/100% 6000% no-repeat}\
.lrw-ad-anim::after{content:"";position:absolute;inset:0;background:url("' + CONFIG.sponsor.logo + '") calc(50% + var(--h) * .0121) calc(50% + var(--h) * .0219)/100% auto no-repeat;transition:opacity .3s}\
.lrw-ad-anim.play{animation:lrwLogo 3s steps(59) forwards}\
.lrw-ad-anim.play::after{opacity:0;transition:none}\
@keyframes lrwLogo{from{background-position:0 0}to{background-position:0 100%}}\
.lrw-ad-title{font-family:StoiximanSans,"Luben Web",system-ui,sans-serif;font-weight:700;font-size:23px;line-height:1;letter-spacing:.2px;text-transform:uppercase;white-space:nowrap}\
.lrw-ad-copy{font-family:StoiximanSans,"Luben Web",system-ui,sans-serif;font-size:14px;line-height:1.2;color:#fff}\
.lrw-ad-terms{font-size:10px;line-height:1.2;color:#fff;opacity:.9}\
.lrw-ad-ball{margin-left:8px;margin-top:-6px;align-self:flex-start;width:40px;height:50px;filter:drop-shadow(0 0 8px rgba(80,140,255,.6));flex:0 0 auto;transform-origin:50% 0;animation:lrwSwing 2.6s ease-in-out infinite}\
@keyframes lrwSwing{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}\
.lrw-ad-ball+.lrw-ad-go{margin-left:6px}\
.lrw-ad-legal{display:flex;flex-wrap:nowrap;align-items:center;gap:10px;line-height:1.3;padding:6px 18px;font-size:10px;font-weight:600;letter-spacing:.3px;background:#0055ff;color:#fff}\
.lrw-ad-legal>span{flex:1 1 0;min-width:0}\
.lrw-legal-short{display:none}\
.lrw-ad-legal.is-short .lrw-legal-full{display:none}\
.lrw-ad-legal.is-short .lrw-legal-short{display:block}\
@media(max-width:520px){.lrw-ad-legal{justify-content:center}.lrw-ad-legal>span{flex:0 1 auto}.lrw-legal-full{display:none!important}.lrw-legal-short{display:block}}\
.lrw-mpu .lrw-ad-legal>span{flex:0 1 auto}\
.lrw-ad-eeep{width:30px;height:30px;flex:0 0 auto;border-radius:3px;align-self:center}\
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
.lrw-mpu .lrw-ad{margin:0;border-radius:8px;flex:0 0 auto;background:#0055ff}\
.lrw-mpu .lrw-ad-main{padding:5px 8px;justify-content:center}\
.lrw-mpu .lrw-ad-col{align-items:flex-start;gap:1px}\
.lrw-mpu .lrw-ad-row{gap:6px}\
.lrw-mpu .lrw-ad-anim{--h:20px}\
.lrw-mpu .lrw-ad-title{font-size:16px}\
.lrw-mpu .lrw-ad-copy{font-size:10px}\
.lrw-mpu .lrw-ad-terms{font-size:7.5px}\
\
.lrw-mpu .lrw-ad-ball{display:none}\
.lrw-mpu .lrw-ad-legal{justify-content:center;padding:3px 8px;gap:6px;font-size:8px;line-height:1.25;background:#00143c}\
.lrw-mpu .lrw-ad-eeep{width:18px;height:18px;border-radius:2px}\
.lrw-mpu .lrw-soon{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-weight:900;text-transform:uppercase;font-size:13px;letter-spacing:.5px}\
.lrw-mpu .lrw-soon b{font-size:34px;color:var(--pink)}\
@media(max-width:520px){.lrw-ad-txt b{font-size:14px}.lrw-ad-legal{font-size:8px}}\
.lrw-snow{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}\
.lrw-modal{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(8,8,12,.82);backdrop-filter:blur(6px);opacity:0;transition:opacity .25s}\
.lrw-modal.on{opacity:1}\
.lrw-panel{position:relative;width:min(760px,100%);height:min(100%,980px);display:flex;flex-direction:column;overflow:hidden;border-radius:22px;padding:22px;background:radial-gradient(120% 90% at 50% 0%,#3d0b25 0%,#16171a 60%);border:1px solid rgba(255,43,110,.35);transform:translateY(20px) scale(.97);transition:transform .3s cubic-bezier(.2,.9,.3,1.2)}\
.lrw-modal.on .lrw-panel{transform:none}\
.lrw-x{position:absolute;top:12px;right:14px;background:none;border:0;color:#fff;font-size:28px;cursor:pointer;opacity:.7;z-index:3}\
.lrw-grid{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:minmax(0,1fr);gap:10px;margin:14px 0 10px;flex:1 1 auto;min-height:0}\
.lrw-grid .lrw-door{aspect-ratio:auto;min-height:0}\
.lrw-door.is-final{grid-column:1/-1}\
.lrw-door.is-final .lrw-cap{font-size:15px;padding:30px 14px 12px}\
@media(max-width:767px){.lrw-strip{margin:12px 10px;padding:14px 14px 10px;border-radius:14px}.lrw-cta{padding:9px 14px;font-size:13px}}\
@media(max-width:520px){.lrw-grid{gap:7px}.lrw-logo{font-size:19px}.lrw-panel{padding:16px}.lrw-head{gap:10px}.lrw-cta{margin-left:0;width:100%}.lrw-ad-main{gap:10px;padding:9px 10px 9px 12px}.lrw-ad-logo{height:12px}.lrw-ad-ball{width:28px;height:36px}.lrw-ad-sep{display:none}.lrw-ad-txt{font-size:10px}.lrw-ad-txt b{font-size:12px;line-height:1.15}.lrw-ad-go{width:30px;height:30px}}\
@media(max-width:520px){.lrw-ad-anim{--h:26px}.lrw-ad-title{font-size:19px}.lrw-ad-copy{font-size:13px}.lrw-ad-terms{font-size:10px}.lrw-ad-legal{font-size:9.5px!important;padding:6px 12px}.lrw-ad-eeep{width:30px;height:30px}}\
.lrw-door{position:relative;aspect-ratio:3/4;border-radius:12px;overflow:hidden;background:#222 center/cover no-repeat;border:1px solid rgba(255,255,255,.12);cursor:pointer;user-select:none;-webkit-user-select:none;touch-action:none}\
.lrw-door .lrw-cap{position:absolute;left:0;right:0;bottom:0;padding:22px 7px 7px;font-size:10.5px;font-weight:800;line-height:1.15;background:linear-gradient(transparent,rgba(0,0,0,.9))}\
.lrw-door .lrw-type{position:absolute;top:6px;left:6px;font-size:9px;font-weight:800;letter-spacing:1px;text-transform:uppercase;background:var(--pink);padding:3px 6px;border-radius:6px}\
.lrw-door canvas{position:absolute;inset:-2px;width:calc(100% + 4px);height:calc(100% + 4px);z-index:2;cursor:url(' + STX_CURSOR + ') 16 16,grab;cursor:-webkit-image-set(url(' + STX_CURSOR + ') 1x,url(' + STX_CURSOR2 + ') 2x) 16 16,grab;cursor:image-set(url(' + STX_CURSOR + ') 1x,url(' + STX_CURSOR2 + ') 2x) 16 16,grab}\
.lrw-door.is-covered{border-color:transparent;background-color:transparent;padding:7px;background-clip:content-box;background-origin:content-box}\
.lrw-door.is-locked{cursor:not-allowed;background:repeating-linear-gradient(135deg,#1c1d22 0 10px,#202127 10px 20px)!important}\
.lrw-lock{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-weight:900;font-size:30px;color:rgba(255,255,255,.35)}\
.lrw-lock small{font-size:11px;letter-spacing:1px}\
.lrw-door.is-today{outline:3px solid var(--pink);outline-offset:-3px;box-shadow:0 0 26px rgba(255,43,110,.7)}\
.lrw-hint{text-align:center;font-size:13px;opacity:.75;margin-top:-4px}\
.lrw-burst{position:fixed;inset:0;pointer-events:none;z-index:2147483646}\
.lrw-vortex{position:fixed;inset:0;z-index:2147483645;overflow:hidden;background:#0055ff;opacity:0;transition:opacity .1s}\
.lrw-vx-in{position:absolute;left:50%;top:50%;transform-origin:50% 50%;will-change:transform}\
.lrw-vortex svg{display:block}\
.lrw-vortex.full{opacity:1}\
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
    var cta = el('button', 'lrw-cta', 'Δες το calendar');
    cta.onclick = function () { openModal(); };
    head.appendChild(cta); root.appendChild(head);

    var row = el('div', 'lrw-row');
    d.forEach(function (day) {
      var s = state(day), m = el('div', 'lrw-mini is-' + s + (isOpened(day) ? ' is-open' : ''), '<span>' + dayNum(day) + '</span><small>ΔΕΚ</small>');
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
      '<span class="lrw-ad-main"><span class="lrw-ad-col">' +
      '<span class="lrw-ad-row"><span class="lrw-ad-anim" role="img" aria-label="Stoiximan"></span><span class="lrw-ad-title">' + esc(s.text) + '</span></span>' +
      '<span class="lrw-ad-copy">' + esc(s.copy) + '</span>' +
      '<span class="lrw-ad-terms">' + esc(s.terms) + '</span></span>' +
      '<svg class="lrw-ad-ball" viewBox="0 0 40 50" aria-hidden="true"><defs><radialGradient id="lrwBall" cx="35%" cy="38%" r="70%"><stop offset="0" stop-color="#6fa2ff"/><stop offset=".45" stop-color="#1f5cff"/><stop offset="1" stop-color="#0a2fa8"/></radialGradient><linearGradient id="lrwCap" x1="0" x2="1"><stop offset="0" stop-color="#8a5a14"/><stop offset=".5" stop-color="#ffd76a"/><stop offset="1" stop-color="#8a5a14"/></linearGradient></defs><path d="M17 6a3 3 0 1 1 6 0" fill="none" stroke="url(#lrwCap)" stroke-width="2"/><rect x="14" y="6" width="12" height="7" rx="1.5" fill="url(#lrwCap)"/><circle cx="20" cy="31" r="17.5" fill="url(#lrwBall)"/><ellipse cx="13" cy="23" rx="5" ry="3.2" fill="#fff" opacity=".45" transform="rotate(-35 13 23)"/></svg>' +
      '</span>' +
      '<span class="lrw-ad-legal' + (shortLegal ? ' is-short' : '') + '"><img class="lrw-ad-eeep" alt="ΕΕΕΠ" src="' + s.eeep + '"><span class="lrw-legal-full">' + esc(s.legal) + '</span><span class="lrw-legal-short">' + esc(s.legalShort) + '</span></span>');
    playLogo(a.querySelector('.lrw-ad-anim'));
    a.href = CONFIG.sponsor.url; a.target = '_blank'; a.rel = 'noopener sponsored';
    return a;
  }

  // Stoiximan logo animation (their LOGO_IN, as a sprite): plays when the bar comes into view, again on hover
  function playLogo(n) {
    if (REDUCED) return; // stays on the full logo
    function go() { n.classList.remove('play'); void n.offsetWidth; n.classList.add('play'); }
    // the animation is a bitmap sprite; when it ends we go back to the vector logo, sharp on every screen
    n.addEventListener('animationend', function () { n.classList.remove('play'); });
    var started = false;
    function start() {
      if (started || !n.isConnected) return; started = true;
      // plays when the bar comes into view, then again every 10s while it stays in view
      var seen = true;
      if ('IntersectionObserver' in window) { seen = false; new IntersectionObserver(function (es) { var v = es[0].isIntersecting; if (v && !seen) go(); seen = v; }, { threshold: .3 }).observe(n); } else go();
      setInterval(function () { if (seen && n.isConnected && !document.hidden) go(); }, 10000);
      var bar = n.closest('.lrw-ad'); if (bar) bar.addEventListener('mouseenter', go);
    }
    (function wait(k) { if (n.isConnected) start(); else if (k < 50) setTimeout(function () { wait(k + 1); }, 100); })(0);
  }

  /* ---------- modal with the doors ---------- */
  function openModal(focusDate) {
    var modal = el('div', 'lrw lrw-modal'), panel = el('div', 'lrw-panel');
    var x = el('button', 'lrw-x', '×'); x.onclick = close;
    modal.onclick = function (e) { if (e.target === modal) close(); };
    function onKey(e) { if (e.key === 'Escape') close(); }
    function close() { removeEventListener('keydown', onKey); modal.classList.remove('on'); setTimeout(function () { modal.remove(); refresh(); }, 250); }
    addEventListener('keydown', onKey);

    panel.appendChild(x);
    panel.appendChild(el('div', '', LOGO_HTML));
    var grid = el('div', 'lrw-grid');
    CONFIG.days.forEach(function (day, i) { var dd = door(day); if (i === CONFIG.days.length - 1 && CONFIG.days.length % 4 === 1) dd.classList.add('is-final'); grid.appendChild(dd); });
    warmImages();
    panel.appendChild(grid);
    panel.appendChild(adBar());
    modal.appendChild(panel); document.body.appendChild(modal);
    requestAnimationFrame(function () { modal.classList.add('on'); });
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
    d.classList.add('is-covered');
    requestAnimationFrame(function () { scratchCover(d, day); });
    return d;
  }

  /* ---------- scratch layer ---------- */
  function scratchCover(doorEl, day) {
    var c = document.createElement('canvas'), r = doorEl.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    c.width = (r.width + 4) * dpr; c.height = (r.height + 4) * dpr; doorEl.appendChild(c);
    var x = c.getContext('2d'); x.scale(dpr, dpr);
    var w = r.width + 4, h = r.height + 4;
    var g = x.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#ff2b6e'); g.addColorStop(.5, '#a0206e'); g.addColorStop(1, '#0055ff');
    x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.globalAlpha = .18; x.fillStyle = '#fff';
    for (var i = 0; i < 40; i++) { x.beginPath(); x.arc(Math.random() * w, Math.random() * h, 1 + Math.random() * 2.5, 0, 7); x.fill(); }
    x.globalAlpha = 1; x.textAlign = 'center'; x.fillStyle = '#fff';
    x.font = '900 ' + Math.round(Math.min(w * .42, h * .42)) + 'px ' + getComputedStyle(doorEl).fontFamily;
    x.fillText(dayNum(day), w / 2, h * .52);
    x.font = '800 ' + Math.round(Math.min(w * .1, h * .1)) + 'px ' + getComputedStyle(doorEl).fontFamily;
    if (state(day) === 'today') x.fillText('✦ ΣΗΜΕΡΑ ✦', w / 2, h * .74);
    else x.fillText('ΤΟ ΕΧΑΣΕΣ;', w / 2, h * .74);
    var hs = Math.round(Math.min(w * .1, h * .085)), ff = getComputedStyle(doorEl).fontFamily;
    do { x.font = '700 ' + hs + 'px ' + ff; } while (x.measureText('ΞΥΣΕ ΓΙΑ ΝΑ ΔΕΙΣ').width > w * .86 && --hs > 6);
    x.globalAlpha = .85; x.fillText('ΞΥΣΕ ΓΙΑ ΝΑ ΔΕΙΣ', w / 2, h * .86); x.globalAlpha = 1;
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
      doorEl.classList.remove('is-covered');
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
    warmVortex();
    if (warmed) return; warmed = true;
    CONFIG.days.forEach(function (d) { var im = new Image(); im.decoding = 'async'; im.src = d.img; if (im.decode) im.decode().catch(function () {}); });
  }

  /* ---------- warm up the target page while the user scratches ---------- */
  var prefetched = {};
  function prefetch(url) {
    if (prefetched[url]) return; prefetched[url] = 1;
    var l = document.createElement('link'); l.rel = 'prefetch'; l.href = url; document.head.appendChild(l);
    // Chrome/Edge: load the whole page hidden in the background while the user scratches,
    // so it is already there when the vortex ends (no white flash). Other browsers ignore it.
    if (HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules')) {
      var sr = document.createElement('script'); sr.type = 'speculationrules';
      sr.textContent = JSON.stringify({ prerender: [{ source: 'list', urls: [url], eagerness: 'immediate' }] });
      document.head.appendChild(sr);
    }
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
  // Stoiximan vortex: their spiral (Comp 1 of the logo animation .aep), exported with Bodymovin to assets/stx-vortex.json.
  // Starts small in the door, the spiral grows until it fills the screen, then the content opens
  var vxData = null, vxLoading = false;
  function warmVortex() {
    if (vxLoading || REDUCED) return; vxLoading = true;
    function getJson() { fetch(asset('stx-vortex.json')).then(function (r) { return r.json(); }).then(function (j) { vxData = j; }).catch(function () {}); }
    if (window.lottie) return getJson();
    var sc = document.createElement('script'); sc.src = asset('lottie_light.min.js'); sc.async = true; sc.onload = getJson; document.head.appendChild(sc);
  }
  // Vortex timing. The frames are driven by hand (not lottie's player) so the motion is one smooth curve:
  // a quick whoosh: it starts from the small logo and keeps speeding up to the very end (never slows down).
  var VX_MS = 700;        // total length
  var VX_POW = 2.2;       // how hard it accelerates (1 = even pace, higher = slower start, faster finish)
  var VX_ZOOM = 1.45;     // bigger than the screen, so the spiral fills it
  var VX_MAXPX = 1280;    // drawn at most this many device pixels wide, then scaled up on the GPU (the mattes are heavy)
  // Comp 1's own time-remap slows down after 0.55s (frame 33 of 50); this undoes that so the pace stays even
  function vxFrame(u) {
    var V = 33 + 17 / 1.54;
    var v = V * Math.pow(u, VX_POW);
    return v <= 33 ? v : 33 + (v - 33) * 1.54;
  }
  function launch(doorEl, day, stay) {
    warmVortex();
    if (REDUCED || !vxData || !window.lottie) return launchZoom(doorEl, day, stay);
    var W = innerWidth, H = innerHeight, dpr = devicePixelRatio || 1;
    var k = Math.min(1, VX_MAXPX / (Math.max(W, H) * dpr));
    var z = el('div', 'lrw lrw-vortex'), inner = el('div', 'lrw-vx-in');
    inner.style.cssText = 'width:' + W * k + 'px;height:' + H * k + 'px;transform:translate(-50%,-50%) scale(' + VX_ZOOM / k + ')';
    z.appendChild(inner); document.body.appendChild(z);
    var an = lottie.loadAnimation({ container: inner, renderer: 'svg', loop: false, autoplay: false, animationData: vxData, rendererSettings: { preserveAspectRatio: 'xMidYMid slice' } });
    var last = an.totalFrames - 1;
    an.goToAndStop(0, true);
    z.getBoundingClientRect();
    z.classList.add('full');
    var done = false, t0 = 0;
    function end() { if (done) return; done = true; if (stay) setTimeout(function () { an.destroy(); z.remove(); }, 300); else go(day.url); }
    function tick(now) {
      if (done) return;
      if (!t0) t0 = now;
      var u = Math.min(1, (now - t0) / VX_MS);
      an.goToAndStop(Math.min(last, vxFrame(u)), true);
      if (u < 1) requestAnimationFrame(tick); else end();
    }
    setTimeout(function () { requestAnimationFrame(tick); }, 100); // after the fade-in
    setTimeout(end, VX_MS + 2000); // safety net
  }

  function launchZoom(doorEl, day, stay) {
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
  addEventListener('pageshow', function (e) { if (e.persisted) { var z = document.querySelector('.lrw-zoom,.lrw-vortex'); if (z) z.remove(); } });

  var CLICK = '';
  function go(url) {
    url = CLICK + (CLICK ? encodeURIComponent(url) : url);
    if (window.top !== window) { try { window.top.location.href = url; return; } catch (e) { window.open(url, '_blank'); return; } }
    location.href = url;
  }

  /* ---------- 300x250: today's door only, same progress as the strip ---------- */
  function buildMpu(mount) {
    mount.innerHTML = '';
    var box = el('div', 'lrw lrw-mpu'), days = CONFIG.days, first = days[0];
    var sn = el('canvas', 'lrw-snow'); box.appendChild(sn);
    box.appendChild(el('div', '', LOGO_HTML));
    var avail = days.filter(function (d) { return d.date <= TODAY; });
    if (!avail.length) {
      box.appendChild(el('div', 'lrw-door lrw-soon', 'Ξεκινάει<b>' + dayNum(first) + ' ' + MONTHS[+first.date.slice(5, 7)].toUpperCase() + '</b>'));
    } else {
      var day = avail[avail.length - 1], stage = el('div', 'lrw-stage'); // only today's door (after 31/12: the last one)
      stage.appendChild(door(day));
      stage.appendChild(el('div', 'lrw-date', dayNum(day) + ' ' + MONTHS[+day.date.slice(5, 7)].toUpperCase()));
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
  // the page stayed open past midnight (Athens): open the new day without a reload
  if (!TEST) setInterval(function () { var t = todayAthens(); if (t !== TODAY && !document.querySelector('.lrw-modal')) { TODAY = t; refresh(); } }, 60000);
  // another frame/tab of the same site scratched a door: redraw
  addEventListener('storage', function (e) { if (e.key === CONFIG.storageKey) refresh(); });
  // ask the site's own server for the time (a HEAD request, no content), wait at most 1.5s for it
  function serverClock(done) {
    var fin = false; function end() { if (!fin) { fin = true; done(); } }
    setTimeout(end, 1500);
    if (TEST || !window.fetch) return end();
    fetch(location.origin + '/?lrwclock=' + Date.now(), { method: 'HEAD', cache: 'no-store', credentials: 'omit' })
      .then(function (r) {
        var t = Date.parse(r.headers.get('Date'));
        if (t) { clockOffset = t - Date.now(); var d = todayAthens(); if (d !== TODAY) { TODAY = d; if (fin) refresh(); } }
        end();
      }, end);
  }
  function boot() { serverClock(start); }
  var ready = false;
  function start() {
    ready = true;
    var st = el('style'); st.textContent = css; document.head.appendChild(st);
    ['https://luben.tv', 'https://cdnv2.luben.tv'].forEach(function (h) { if (location.origin === h) return; var l = el('link'); l.rel = 'preconnect'; l.href = h; document.head.appendChild(l); });
    mpuEl = document.getElementById('luben-rewind-mpu');
    mountEl = mountEl || document.getElementById('luben-rewind');
    if (mountEl) buildStrip(mountEl);
    if (mpuEl) { CLICK = mpuEl.getAttribute('data-click') || ''; if (CLICK.indexOf('%%') === 0) CLICK = ''; buildMpu(mpuEl); }
  }
  window.LubenRewind = { open: openModal,
    _transition: TEST ? function (i) { var d = document.querySelector('.lrw-door[data-date="' + CONFIG.days[i].date + '"]'); launch(d, CONFIG.days[i], true); } : undefined, mount: function (node) { mountEl = node; if (ready) buildStrip(node); } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
