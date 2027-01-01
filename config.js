/* ELM Coaching (Elliot): every setting in one place.
   ------------------------------------------------------------------
   Every page in this folder loads this file first. An empty value has not
   come from Elliot yet, and fails safe: the form refuses to submit, and
   the pages show a marked placeholder.

   To click through before anything is connected, open
   index.html?preview=1. That skips the opt-in webhook only. */

window.ELM = {

  // ---- Brand and legal -------------------------------------------------
  brandName: 'ELM Coaching',
  // His white logo with the black taken out, for the header and footer.
  logo: 'assets/logo-white.png',
  coachName: 'Elliot',          // add his surname if he wants it shown
  coachFirstName: 'Elliot',
  coachRole: 'Physique Coach',
  coachPhoto: 'assets/elliot-headshot.jpg',
  coachPhone: '+61 489 974 467',
  contactEmail: 'elliotm258@gmail.com',
  privacyUrl: 'privacy.html',
  termsUrl: 'terms.html',
  // Empty: the footer link is hidden.
  instagramUrl: '',

  // ---- Images and proof ------------------------------------------------
  // The two resource covers with the laptop and phone: index.html and step
  // 3 of confirmed.html. A see-through PNG, 1048 x 810.
  offerImage: 'assets/offer-mockup.png',
  // Before/afters, cropped from Elliot's Instagram post of 5 October 2025,
  // with the time and weights he put on each. They show in this order. Leave
  // from and to empty to show the time only. The photos are 957 x 627.
  // An empty list shows marked placeholders.
  transformations: [
    { img: 'assets/results/transformation-01.jpg', time: '3 months', from: '87kg', to: '80kg' },
    { img: 'assets/results/transformation-02.jpg', time: '3 months', from: '86kg', to: '79kg' },
    { img: 'assets/results/transformation-03.jpg', time: '3 months', from: '72kg', to: '62kg' },
    { img: 'assets/results/transformation-04.jpg', time: '4 months', from: '78kg', to: '79kg' },
    { img: 'assets/results/transformation-05.jpg', time: '4 months', from: '92kg', to: '79kg' },
    { img: 'assets/results/transformation-06.jpg', time: '3 months', from: '67kg', to: '73kg' },
    { img: 'assets/results/transformation-07.jpg', time: '2 months', from: '88kg', to: '83kg' },
    { img: 'assets/results/transformation-08.jpg', time: '3 months', from: '', to: '' },
    { img: 'assets/results/transformation-09.jpg', time: '6 months', from: '108kg', to: '86kg' },
    { img: 'assets/results/transformation-10.jpg', time: '1.5 months', from: '95kg', to: '87kg' },
    { img: 'assets/results/transformation-11.jpg', time: '3 months', from: '81kg', to: '74kg' },
    { img: 'assets/results/transformation-12.jpg', time: '12 months', from: '68kg', to: '80kg' },
    { img: 'assets/results/transformation-13.jpg', time: '12 months', from: '68kg', to: '74kg' },
    { img: 'assets/results/transformation-14.jpg', time: '3 months', from: '59kg', to: '54kg' },
    { img: 'assets/results/transformation-15.jpg', time: '6 months', from: '64kg', to: '68kg' }
  ],
  // Real client words only, e.g. [['Sam', 'What Sam said.'], ...].
  // Empty: marked placeholders show. These five are from Elliot (2027-01-01).
  quotes: [
    ['Brad H', 'I didn’t take my t-shirt off before working with Elliot. I have a sick physique now, when all my mates saw me at the beach they were like bro WTF.. where have you been hiding?'],
    ['Danial H', 'I’ve never looked so good before and seen my abs like this. All props to Elliot, he’s done such an incredible job for me and made the process so easy to follow. Lowkey a wizard at this point.'],
    ['Jake Z', 'Elliot has genuinely helped me so much in life, losing 15kg in 16 weeks. Before working with Elliot, I realised I had no idea what I was doing. The time, effort and knowledge he’s put into helping me has completely transformed my life.'],
    ['Lewis H', '6 weeks ago, joined with Elliot. 8kgs down, I love how easy it is to follow. Elliot’s always there whenever I need him making everything easy so I don’t have to worry about anything'],
    ['Michael E', 'A year ago I was very insecure in myself, I didn’t like going out in public. Since teaming up with Elliot, I’ve managed to drop 20kgs in 20 weeks which is crazy to me, it’s been life changing ever since']
  ],
  // The short one in the booking pop-up: a sentence from the list above.
  popupQuote: ['Danial H', 'I’ve never looked so good before and seen my abs like this.'],

  // ---- The calculator --------------------------------------------------
  // The sums:
  //   BMR      = 10 x weight(kg) + 6.25 x height(cm) - 5 x age + offset
  //   Target   = BMR x activity x goal
  //   Protein  = 30% of target / 4,  Carbs = 45% / 4,  Fats = 25% / 9
  bmrOffset: { female: -161, male: 5 },
  activityLevels: [
    { key: 'sedentary', factor: 1.2,   label: 'Sedentary (Spend most of the day sitting, with little or no exercise)' },
    { key: 'light',     factor: 1.375, label: 'Lightly Active (Exercise 1-3 times/week)' },
    { key: 'moderate',  factor: 1.465, label: 'Moderate (Exercise 4-5 times/week)' },
    { key: 'active',    factor: 1.55,  label: 'Active (Daily exercise or intense exercise 3-4 times/week)' },
    { key: 'very',      factor: 1.725, label: 'Very Active (Intense exercise 6-7 times/week)' },
    { key: 'extra',     factor: 1.9,   label: 'Extra Active (Very intense exercise daily, or physical job)' }
  ],
  goals: [
    { key: 'loss',      factor: 0.8, label: 'Lose Fat' },
    { key: 'mild-loss', factor: 0.9, label: 'Lean Out Slowly' },
    { key: 'maintain',  factor: 1,   label: 'Build Muscle & Lose Fat' },
    { key: 'mild-gain', factor: 1.1, label: 'Lean Muscle Gain' },
    { key: 'gain',      factor: 1.2, label: 'Gain Size' }
  ],
  macroSplit: { protein: 0.30, carbs: 0.45, fats: 0.25 },

  // Receives { gender, age, height, weight } and returns the BMR in
  // calories per day, or null if something is missing.
  bmr: function (i) {
    var c = window.ELM;
    var a = Number(i && i.age), h = Number(i && i.height), w = Number(i && i.weight);
    var offset = c.bmrOffset[i && i.gender];
    if (!(a > 0 && h > 0 && w > 0) || offset === undefined) return null;
    return 10 * w + 6.25 * h - 5 * a + offset;
  },
  // The same plus { activity, goal } (their keys above). Returns every
  // figure the results page shows, rounded, or null.
  targets: function (i) {
    var c = window.ELM, bmr = c.bmr(i);
    var act = c.activityLevels.filter(function (x) { return x.key === i.activity; })[0];
    var goal = c.goals.filter(function (x) { return x.key === i.goal; })[0];
    if (!(bmr > 0) || !act || !goal) return null;
    var cal = bmr * act.factor * goal.factor, m = c.macroSplit;
    return {
      bmr: Math.round(bmr),
      calories: Math.round(cal),
      protein: Math.round(cal * m.protein / 4),
      carbs: Math.round(cal * m.carbs / 4),
      fats: Math.round(cal * m.fats / 9),
      activityLabel: act.label,
      goalLabel: goal.label
    };
  },

  // ---- CRM (GoHighLevel) -----------------------------------------------
  // An inbound webhook in Elliot's sub-account. While it is empty the form
  // shows an error and refuses to submit, so a lead is never lost quietly.
  registrationWebhook: 'https://services.leadconnectorhq.com/hooks/g0nLlN6Z53xBWRqErFb1/webhook-trigger/a3981208-49c2-4fd7-b2c4-2804f4f02996',
  // Where the form goes once it is sent.
  resultUrl: 'result.html',
  // The results page sends watched-start, watched-25, -50, -75,
  // watched-complete, protocol-unlocked and protocol-claimed here.
  progressWebhook: '',

  // ---- The video on result.html (Tella) ---------------------------------
  // vslTellaId is the video on Tella: its ID, its link or its whole embed
  // code. While it is empty, vslWistiaId plays, then vslFile. With all three
  // empty the page shows a placeholder, and the buttons stay locked
  // (result.html?watched=99 unlocks them for testing).
  // Until the Tella link is in, the web copy of the VSL in assets/ plays.
  vslTellaId: '',
  // How fast the Tella video plays: 1 is normal, 1.1 is 10% faster.
  vslSpeed: 1,
  vslWistiaId: '',
  vslFile: 'assets/elliot-vsl.mp4',
  seconds: 209,              // runtime; corrected from the video once it loads
  // At this share of the video the gift is reached and the Skinny-Fat
  // Blueprint & Recipe Book buttons unlock. They open the booking pop-up.
  // 81.5% is 2:50 of the video, as Elliot says "the button under this video
  // has just unlocked". Re-time it if the video is re-cut.
  unlockAtPercent: 81.5,

  // ---- Booking ---------------------------------------------------------
  // The ID of Elliot's GHL calendar, embedded in the pop-up on result.html
  // and on booking.html. Empty: a placeholder shows.
  bookingCalendarId: 'BbrDM4IEpUQsdiREcO0Y',
  // Where a booking made in it goes next. In GHL, leave the calendar's own
  // redirect off: the listener at the bottom of this file does it, and
  // passes the booked time so confirmed.html can offer "add to calendar".
  confirmedUrl: 'confirmed.html',
  // The call's length in minutes, used in the copy and for "add to calendar" on confirmed.html.
  sessionMinutes: 20,

  // ---- The video on confirmed.html -------------------------------------
  // A Wistia ID takes priority over a file. Both empty: a placeholder shows.
  confirmVideoWistiaId: '',
  confirmVideoFile: 'assets/confirm-video.mp4',
  confirmVideoPoster: 'assets/confirm-video-poster.jpg',
  // Its height as a share of its width. 56.25% is 16:9; this video is
  // 1152 x 720.
  confirmVideoRatio: '62.5%',

  // ---- Meta pixel ------------------------------------------------------
  metaPixelId: ''
};

/* ---- Below here is plumbing, not settings ---------------------------- */

// When the embedded GHL calendar confirms a booking, it posts
// "msgsndr-booking-complete" to the page. The visitor goes on to
// confirmedUrl, with the booked time as ?start= when the message carries
// one. GHL does not document this message, so the time is looked for under
// several likely names. Test with a real booking: the console logs it.
window.addEventListener('message', function (e) {
  if (!/^https:\/\/([a-z0-9-]+\.)*(leadconnectorhq\.com|msgsndr\.com)$/.test(e.origin)) return;
  var d = e.data;
  if (!Array.isArray(d) || d[0] !== 'msgsndr-booking-complete') return;
  try { console.log('[ELM] GHL booking message', d); } catch (x) {}
  if (typeof fbq === 'function') fbq('track', 'Schedule');
  var keys = ['startTime', 'start_time', 'appointmentStartTime', 'appointment_start_time',
              'selectedSlot', 'selected_slot', 'slot', 'startDate', 'start_date', 'start'];
  function find(o, depth) {
    if (typeof o === 'string') { try { o = JSON.parse(o); } catch (x) { return null; } }
    if (!o || typeof o !== 'object' || depth > 4) return null;
    for (var i = 0; i < keys.length; i++) {
      var v = o[keys[i]];
      if (v && (typeof v === 'string' || typeof v === 'number') && !isNaN(new Date(v))) return new Date(v);
    }
    for (var k in o) { var r = find(o[k], depth + 1); if (r) return r; }
    return null;
  }
  var when = null;
  for (var i = 1; i < d.length && !when; i++) when = find(d[i], 0);
  var u = new URL((window.ELM && window.ELM.confirmedUrl) || 'confirmed.html', window.location.href);
  if (when) u.searchParams.set('start', when.toISOString());
  // A short pause so GHL's own confirmation and tracking finish first.
  setTimeout(function () { window.location.href = u.toString(); }, 1200);
});

(function (c) {
  if (!c.metaPixelId) return;
  !function(f,b,e,v,n,t,s)
  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
  n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t,s)}(window, document,'script',
  'https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', c.metaPixelId);
  fbq('track', 'PageView');
})(window.ELM);

// data-elm="coachName" fills an element's text from the settings above;
// data-elm-href="privacyUrl" sets a link, and hides it if the setting is
// empty; data-elm-tel="coachPhone" makes a phone link; data-elm-photo
// takes Elliot's photo when coachPhoto is set, and data-elm-logo the logo.
document.addEventListener('DOMContentLoaded', function () {
  var c = window.ELM || {};
  document.querySelectorAll('[data-elm]').forEach(function (el) {
    var v = c[el.getAttribute('data-elm')];
    if (v) el.textContent = v;
  });
  document.querySelectorAll('[data-elm-href]').forEach(function (el) {
    var v = c[el.getAttribute('data-elm-href')];
    if (v) el.href = v; else el.hidden = true;
  });
  document.querySelectorAll('[data-elm-tel]').forEach(function (el) {
    var v = c[el.getAttribute('data-elm-tel')];
    if (v) { el.classList.remove('is-missing'); el.textContent = v; el.href = 'tel:' + v.replace(/[^\d+]/g, '').replace(/^0/, '+61'); }
  });
  document.querySelectorAll('[data-elm-src]').forEach(function (el) {
    var v = c[el.getAttribute('data-elm-src')];
    if (v) el.src = v;
  });
  if (c.logo) {
    document.querySelectorAll('[data-elm-logo]').forEach(function (el) {
      el.innerHTML = '';
      var img = document.createElement('img');
      img.src = c.logo; img.alt = c.brandName || '';
      el.appendChild(img);
    });
  }
  if (c.coachPhoto) {
    document.querySelectorAll('[data-elm-photo]').forEach(function (el) {
      el.style.background = 'url("' + c.coachPhoto + '") center / cover no-repeat';
      el.classList.add('has-photo');
    });
  }
});
