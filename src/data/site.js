// Everything more than one page uses: links, contact details, plans and the questions.
// Change a price or an answer here and every page that shows it follows.

export const SITE = {
  name: 'Thiradesk',
  url: 'https://thiradesk.com',
  email: 'info@thiradesk.com',
  tagline: "Your front desk, in every guest's pocket.",
  // The demo-request form posts to the Thiradesk app (src/routes/lead.js in the app's repo).
  leadEndpoint: 'https://app.thiradesk.com/api/lead',
  // Sign-up and login live in the app (src/routes/start.js). The price buttons add ?plan=free|pro|hotel.
  signup: 'https://app.thiradesk.com/start',
  login: 'https://app.thiradesk.com/admin/login',
  demo: {
    villas: 'https://app.thiradesk.com/g/kyma-villas',
    hotel: 'https://app.thiradesk.com/g/hotel-galazio',
  },
};

export const NAV = [
  { href: '/features/', label: 'Features' },
  { href: '/villas/', label: 'For villas' },
  { href: '/hotels/', label: 'For hotels' },
  { href: '/pricing/', label: 'Pricing' },
  { href: '/faq/', label: 'FAQ' },
  { href: '/contact/', label: 'Contact' },
];

export const PLANS = [
  {
    id: 'free', name: 'Free', price: 0, for: 'Your guest guide, for one property',
    items: ['Guest app with Wi‑Fi, house info and local guide', 'QR codes for up to 30 rooms or villas', 'Guests in five languages'],
    cta: 'Start free',
  },
  {
    id: 'pro', name: 'Pro', price: 49, for: 'For villas and rooms to let', pick: true,
    items: ['Everything Thiradesk does', 'Up to 10 villas or rooms'],
    cta: 'Get Pro',
  },
  {
    id: 'hotel', name: 'Hotel', price: 99, for: 'For small hotels',
    items: ['Everything Thiradesk does', 'Up to 30 rooms'],
    cta: 'Get Hotel',
  },
];

export const EVERYTHING = [
  'Requests, orders and bookings',
  'Chat in the app, and WhatsApp',
  'Online check-in with passport scanning',
  'Booking import from Airbnb, Booking.com and Vrbo',
  'Room service and pool-bar orders',
  'Ticket printers for kitchen and bar',
  'Local guide with recommended partners',
  'Alerts, reminders and Telegram',
  'Team with their own lists',
  'AADE declarations, ready to submit',
  'Automatic check-in, welcome and review emails',
  'Monthly report',
];

// The questions, in groups. `tags` decide which pages show a question besides the FAQ page.
export const FAQ = [
  {
    group: 'For guests',
    items: [
      { q: 'Do guests need to download an app?', tags: ['villas', 'hotels'],
        a: 'No. Thiradesk opens in the phone’s browser from the QR code in the room or from a link you send. Guests can add it to their home screen if they like.' },
      { q: 'How do guests find it?', tags: ['villas'],
        a: 'Each room or villa gets its own QR code to print on a card. The online check-in link goes out by email a few days before arrival, or you send it on WhatsApp from Arrivals. Each unit also has a permanent check-in link you can paste into your Airbnb or Booking.com messages.' },
      { q: 'Which languages does it speak?', tags: ['hotels'],
        a: 'The guest app’s buttons and pages are in English, Greek, German, Italian and French, and it opens in the guest’s own language. Your own texts show in the languages you write them in. Guests can message you in any language: one tap shows you the translation. Your panel is in English or Greek.' },
      { q: 'Can guests pay in the app?', tags: ['hotels'],
        a: 'Not yet. Guests order and book at your prices and pay you as they do today. Online payment is on the way.' },
    ],
  },
  {
    group: 'Setting up and running it',
    items: [
      { q: 'What do I need to get started?', tags: [],
        a: 'A phone. Create your free account, add your Wi‑Fi, house information and rooms or villas, and print the QR cards. Would you rather we set it up with you? Book a demo. A ticket printer for orders is optional.' },
      { q: 'Does it work with Airbnb, Booking.com and Vrbo?', tags: ['villas'],
        a: 'Yes. Add each villa’s or room’s calendar link from Airbnb, Booking.com or Vrbo, and new bookings appear in Arrivals, with date changes and cancellations kept up to date. The platforms don’t share guests’ names, so those arrive when the guest checks in online.' },
      { q: 'What happens if nobody answers a request?', tags: ['hotels'],
        a: 'Every new request alerts your phone and plays a sound at reception. If it’s still waiting after five minutes, Thiradesk alerts the team again. After fifteen minutes it emails you as well.' },
      { q: 'Can my team use it?', tags: ['hotels'],
        a: 'Yes. Everyone gets their own login. Let reception handle everything, or hand requests out, so housekeeping and maintenance each see their own list.' },
      { q: 'Do I need a ticket printer?', tags: ['hotels'],
        a: 'No. Orders always reach your phone and the panel. If you want them printed at the kitchen or bar, Thiradesk works with a low-cost thermal ticket printer.' },
    ],
  },
  {
    group: 'Greece and the AADE',
    items: [
      { q: 'Does Thiradesk help with the AADE short-term stay declarations?', tags: ['villas'],
        a: 'Yes. Private hosts must declare every short stay in the AADE registry by the 20th of the following month. Thiradesk lists the stays that are ready, works out the climate fee, VAT, municipal tax and the net amount, and puts every value next to a copy button.' },
      { q: 'Does it submit the declarations for me?', tags: [],
        a: 'Not yet. You file on AADE’s own site with the work already done, mark each stay as submitted, see the deadlines, and download the month as a spreadsheet for your accountant.' },
      { q: 'Do hotels need the AADE page?', tags: [],
        a: 'No. The declarations are for short-term rentals by private hosts, such as a villa on Airbnb. For a hotel or other registered business, the page stays switched off.' },
      { q: 'I’m not in Greece. Is Thiradesk for me?', tags: [],
        a: 'Yes. Everything works wherever your guests stay. The AADE page simply stays out of your way.' },
    ],
  },
  {
    group: 'Your data',
    items: [
      { q: 'Where is the data kept?', tags: [],
        a: 'On servers in the EU. Check-in details are encrypted, and there are encrypted backups every night in more than one place.' },
      { q: 'Do you keep copies of passports?', tags: ['villas'],
        a: 'No. The passport or ID is read on the guest’s own phone. No photo or copy of the document is sent or kept: only the details the law asks for are saved, and they’re encrypted.' },
      { q: 'Who owns the data?', tags: [],
        a: 'You do. Ask for a full export of your business’s data whenever you want it.' },
    ],
  },
  {
    group: 'Prices',
    items: [
      { q: 'Can I start free and upgrade later?', tags: ['pricing'],
        a: 'Yes. Your account opens in two minutes with the guest guide for one property. When you want requests, chat and online check-in, ask for Pro or Hotel from your panel and we’ll call you to switch it on. Nothing you’ve set up changes.' },
      { q: 'Do prices include VAT?', tags: ['pricing'],
        a: 'No. Prices are per month in euros, and VAT is added where it applies.' },
      { q: 'How do I pay?', tags: ['pricing'],
        a: 'We send you an invoice each month, and you pay by bank transfer.' },
      { q: 'I have more than 30 rooms, or several properties.', tags: ['pricing'],
        a: 'Tell us about them on the contact page and we’ll put together a price.' },
    ],
  },
];

export const faqFor = (tag) => FAQ.flatMap((g) => g.items.filter((i) => i.tags.includes(tag)));
