/* Erika Life — site settings */
/* Paste the Google Apps Script web app URL here after setup (see admin-setup/SETUP.md) */
window.ERIKA_API = 'https://script.google.com/macros/s/AKfycbxJjai9y-lZYJWp8ca3M1IiCWRtUenx6HE0VKCXkQATp0F1o7LxVDf-IMhFiQU8DxhO/exec';
/* Erika's InstaPay account: mobile number people send money to (class bookings + boots deposits) */
window.ERIKA_INSTAPAY_NUMBER = '0111 689 9500';
/* InstaPay number for boots orders (50% deposit) */
window.ERIKA_PAY_BOOTS = window.ERIKA_INSTAPAY_NUMBER;
/* Erika's WhatsApp number, international format without + or spaces (Egypt: 20 then the number without the first 0, e.g. 201001234567) */
window.ERIKA_WHATSAPP = '201043945494';

/* ---------- Payments (change here, the whole site follows) ---------- */
/* InstaPay payment link: opens Erika's account in the InstaPay app (booking + boots).
   The number above stays as a backup for people paying from a computer. Empty = number + Copy number only. */
window.ERIKA_INSTAPAY_LINK = 'https://ipn.eg/S/erika.szenes.katalin/instapay/4h4Vbw';
/* Name people should see as the receiver in InstaPay before they confirm */
window.ERIKA_INSTAPAY_NAME = 'Erika Szenes Katalin';
/* Quick pay popup amount in EGP (footer/menu "Quick pay" button, or erikalife.com/#pay). 0 = price of the next bounce experience */
window.ERIKA_QUICK_PAY_AMOUNT = 500;
/* WhatsApp number that receives the InstaPay screenshot (same format as above) */
window.ERIKA_PAY_WHATSAPP = '201043945494';
/* WhatsApp community invite link (WhatsApp > Communities > Invite via link). Leave '' until it exists:
   the "Join our community" buttons then open a WhatsApp chat asking to be added. */
window.ERIKA_COMMUNITY = '';
/* Message people send when they ask to join (used while ERIKA_COMMUNITY is empty) */
window.ERIKA_COMMUNITY_MSG = 'Hi Erika :)\nPlease add me to your community.\nI want to follow your next bounce experience classes.';
window.erikaCommunityLink = function () {
  return window.ERIKA_COMMUNITY || ('https://api.whatsapp.com/send?phone=' + String(window.ERIKA_WHATSAPP || '').replace(/\D/g, '') + '&text=' + encodeURIComponent(window.ERIKA_COMMUNITY_MSG));
};

/* ---------- Bounce experiences (one-day classes) ----------
   Add one line per experience. It appears in the calendar, the news bar and the booking page.
   id: short unique name, never change it after people book.
   place: name shown on the site. studio (optional): name saved with bookings, keep it fixed once people book.  time: start hour, 24h ("19" = 7 PM).
   audience: who can join (leave '' if open to everyone). membersOnly: true adds a membership number field (off for now).
   Spots = boots pairs per size (BOOT_STOCK in admin-setup/Code.gs: S 2, M 8, L 1 = 11). */
window.ERIKA_EVENTS = [
  { id: 'hsc-2026-12-01', place: 'Heliopolis Sporting Club, Heliopolis branch', studio: 'Heliopolis Sporting Club', area: 'Heliopolis, Cairo', date: '2026-12-01', time: '19', minutes: 60,
    audience: 'Heliopolis Club members only', membersOnly: false, map: 'https://maps.app.goo.gl/WR7QdTBFvLuyEJ1t6', price: 500, was: 850 },
  { id: 'hsc-shorouk-2026-12-12', place: 'Heliopolis Sporting Club, El Shorouk branch', studio: 'Heliopolis Sporting Club El Shorouk', area: 'El Shorouk City, Cairo', date: '2026-12-12', time: '11', minutes: 60,
    audience: 'Heliopolis Club members only', membersOnly: false, map: 'https://share.google/4P9APLPuzqcVgUrC5', price: 500, was: 800,
    page: 'shorouk.html', photo: 'img/shorouk-club.jpg', photoAlt: 'Heliopolis Sporting Club, El Shorouk branch, green lawns and palm trees',
    headline: '<span class="ln"><span>Saturday bounce</span></span><span class="ln"><span>at <em>Heliopolis Club</em></span></span><span class="ln"><span><em>El Shorouk.</em></span></span>',
    blurb: 'Rebound boots in the green heart of the club, palm trees around you, music up. A morning bounce experience with Erika, full of joy and power.' }
];
window.ERIKA_OFFER = 'December 2026 special, limited time';

/* ---------- Early bird (next bounce experience, date not announced yet) ----------
   Shown on the home card, news bar, calendar and booking page while no dated event is coming up.
   People leave name + phone (+ WhatsApp if different). Saved in admin Requests, topic "Early bird".
   Once the date is set: add the event to ERIKA_EVENTS above, message the early birds first, then set this to null. */
window.ERIKA_EARLY = {
  id: 'madinaty-xmas-2026', title: 'Christmas bounce experience', place: 'Madinaty Central Park', area: 'Madinaty, New Cairo',
  when: 'Last week of December 2026', whenShort: 'Last week of December', audience: '', map: 'https://share.google/YDItd9reAGVfaJrid',
  price: 500, was: 850, spots: 11,
  photo: 'img/madinaty-park.jpg', page: 'madinaty.html', photoAlt: 'Madinaty Central Park, the big lawn with palm trees'
};

/* ---------- derived values (no need to edit) ---------- */
(function () {
  var DAYF = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MONF = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  window.ERIKA_EVENTS.forEach(function (e) {
    var p = e.date.split('-').map(Number), h = parseInt(e.time, 10), d = new Date(p[0], p[1] - 1, p[2]);
    e.studio = e.studio || e.place; /* name saved with bookings: never change after people book */
    e.key = e.studio + '|' + e.date + '|' + e.time;
    e.startUTC = Date.UTC(p[0], p[1] - 1, p[2], h - 2, 0, 0); /* Cairo, UTC+2 */
    e.endUTC = e.startUTC + (e.minutes || 60) * 60000;
    e.dayLabel = DAYF[d.getDay()] + ' ' + p[2] + ' ' + MONF[p[1] - 1] + ' ' + p[0];
    e.shortDay = DAYF[d.getDay()].slice(0, 3) + ' ' + p[2] + ' ' + MONF[p[1] - 1].slice(0, 3);
    e.startLabel = ((h % 12) || 12) + ':00 ' + (h >= 12 ? 'PM' : 'AM');
    e.timeLabel = ((h % 12) || 12) + '–' + (((h + 1) % 12) || 12) + (h + 1 >= 12 ? ' PM' : ' AM');
    e.membersOnly = !!e.membersOnly;
  });
  window.ERIKA_EVENTS.sort(function (a, b) { return a.startUTC - b.startUTC; });
  var now = Date.now();
  /* next bounce experience = first one that has not ended yet (or the last one) */
  window.ERIKA_EVENT = window.ERIKA_EVENTS.filter(function (e) { return e.endUTC > now; })[0] || window.ERIKA_EVENTS[window.ERIKA_EVENTS.length - 1] || null;
})();
