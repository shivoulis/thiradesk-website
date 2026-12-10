// Everything more than one page uses: links, contact details, plans and the questions.
// Change a price or an answer here and every page that shows it follows.

export const SITE = {
  name: 'Thiradesk',
  url: 'https://thiradesk.com',
  email: 'info@thiradesk.com',
  tagline: { en: "Your front desk, in every guest's pocket.", el: 'Η ρεσεψιόν σας, στην τσέπη κάθε επισκέπτη.' },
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

// Each text is { en, el }; tr(x, lang) picks one. The functions below return a page's data in its language.
// The one-minute film on the home page (src/components/Film.astro), per language: a vertical cut for
// phones and a 16:9 cut for wider screens, each with a poster frame. Files in public/video/.
// A language without an entry shows no film.
export const FILMS = {
  en: {
    tall: '/video/thiradesk-en-9x16.mp4', wide: '/video/thiradesk-en-16x9.mp4',
    tallPoster: '/video/thiradesk-en-9x16.webp', widePoster: '/video/thiradesk-en-16x9.webp',
    uploaded: '2026-12-10', duration: 'PT1M',
  },
  el: {
    tall: '/video/thiradesk-el-9x16.mp4', wide: '/video/thiradesk-el-16x9.mp4',
    tallPoster: '/video/thiradesk-el-9x16.webp', widePoster: '/video/thiradesk-el-16x9.webp',
    uploaded: '2026-12-10', duration: 'PT1M',
  },
};

export const tr = (x, lang) => (x && typeof x === 'object' && 'en' in x ? (lang === 'el' ? x.el : x.en) : x);

const NAV_ITEMS = [
  { href: '/features/', label: { en: 'Features', el: 'Λειτουργίες' } },
  { href: '/villas/', label: { en: 'For villas', el: 'Βίλες' } },
  { href: '/hotels/', label: { en: 'For hotels', el: 'Ξενοδοχεία' } },
  { href: '/pricing/', label: { en: 'Pricing', el: 'Τιμές' } },
  { href: '/contact/', label: { en: 'Contact', el: 'Επικοινωνία' } },
];
export const navFor = (lang) => NAV_ITEMS.map((n) => ({ href: n.href, label: tr(n.label, lang) }));

const PLAN_ITEMS = [
  {
    id: 'free', name: 'Free', price: 0,
    for: { en: 'Your guest guide, for one room or villa', el: 'Ο οδηγός επισκεπτών, για ένα δωμάτιο ή μία βίλα' },
    items: [
      { en: 'Guest app with Wi‑Fi, house info and local guide', el: 'Εφαρμογή επισκεπτών με Wi‑Fi, πληροφορίες και τοπικό οδηγό' },
      { en: 'A QR code to print for it', el: 'Ένα QR για να το τυπώσετε' },
      { en: 'Guests in five languages', el: 'Επισκέπτες σε πέντε γλώσσες' },
    ],
    cta: { en: 'Start free', el: 'Ξεκινήστε δωρεάν' },
  },
  {
    id: 'pro', name: 'Pro', price: 49, pick: true,
    for: { en: 'For villas and rooms to let', el: 'Για βίλες και ενοικιαζόμενα δωμάτια' },
    items: [
      { en: 'Everything Thiradesk does', el: 'Όλες οι λειτουργίες του Thiradesk' },
      { en: 'Up to 10 villas or rooms', el: 'Έως 10 βίλες ή δωμάτια' },
    ],
    cta: { en: 'Get Pro', el: 'Επιλέξτε Pro' },
  },
  {
    id: 'hotel', name: 'Hotel', price: 99,
    for: { en: 'For small hotels', el: 'Για μικρά ξενοδοχεία' },
    items: [
      { en: 'Everything Thiradesk does', el: 'Όλες οι λειτουργίες του Thiradesk' },
      { en: 'Up to 30 rooms', el: 'Έως 30 δωμάτια' },
    ],
    cta: { en: 'Get Hotel', el: 'Επιλέξτε Hotel' },
  },
];
export const plansFor = (lang) => PLAN_ITEMS.map((p) => ({ ...p, for: tr(p.for, lang), items: p.items.map((i) => tr(i, lang)), cta: tr(p.cta, lang) }));
// Names and prices only, the same in both languages (structured data).
export const PLANS = plansFor('en');

const EVERYTHING_ITEMS = [
  { en: 'Requests, orders and bookings', el: 'Αιτήματα, παραγγελίες και κρατήσεις' },
  { en: 'Chat in the app, and WhatsApp', el: 'Συνομιλία στην εφαρμογή, και WhatsApp' },
  { en: 'Online check-in with passport scanning', el: 'Online check-in με σάρωση διαβατηρίου' },
  { en: 'Booking import from Airbnb, Booking.com and Vrbo', el: 'Εισαγωγή κρατήσεων από Airbnb, Booking.com και Vrbo' },
  { en: 'Room service and pool-bar orders', el: 'Room service και παραγγελίες στο pool bar' },
  { en: 'Ticket printers for kitchen and bar', el: 'Εκτυπωτές παραγγελιών για κουζίνα και μπαρ' },
  { en: 'Local guide with recommended partners', el: 'Τοπικός οδηγός με προτεινόμενους συνεργάτες' },
  { en: 'Alerts, reminders and Telegram', el: 'Ειδοποιήσεις, υπενθυμίσεις και Telegram' },
  { en: 'Team with their own lists', el: 'Ομάδα, ο καθένας με τη λίστα του' },
  { en: 'AADE declarations, ready to submit', el: 'Δηλώσεις ΑΑΔΕ, έτοιμες για υποβολή' },
  { en: 'Automatic check-in, welcome and review emails', el: 'Αυτόματα email για check-in, καλωσόρισμα και κριτική' },
  { en: 'Monthly report', el: 'Μηνιαία αναφορά' },
];
export const everythingFor = (lang) => EVERYTHING_ITEMS.map((i) => tr(i, lang));

// The questions, in groups. `tags` decide which pages show a question besides the FAQ page.
const FAQ_GROUPS = [
  {
    id: 'guests', group: { en: 'For guests', el: 'Για τους επισκέπτες' },
    items: [
      { tags: ['villas', 'hotels'],
        q: { en: 'Do guests need to download an app?', el: 'Χρειάζεται οι επισκέπτες να κατεβάσουν εφαρμογή;' },
        a: { en: 'No. Thiradesk opens in the phone’s browser from the QR code in the room or from a link you send. Guests can add it to their home screen if they like.',
          el: 'Όχι. Το Thiradesk ανοίγει στον browser του κινητού από το QR στο δωμάτιο ή από έναν σύνδεσμο που στέλνετε. Αν θέλουν, οι επισκέπτες το προσθέτουν στην αρχική οθόνη τους.' } },
      { tags: ['villas'],
        q: { en: 'How do guests find it?', el: 'Πώς το βρίσκουν οι επισκέπτες;' },
        a: { en: 'Each room or villa gets its own QR code to print on a card. The online check-in link goes out by email a few days before arrival, or you send it on WhatsApp from Arrivals. Each unit also has a permanent check-in link you can paste into your Airbnb or Booking.com messages.',
          el: 'Κάθε δωμάτιο ή βίλα έχει δικό του QR για να το τυπώσετε σε κάρτα. Ο σύνδεσμος για το online check-in φεύγει με email λίγες μέρες πριν την άφιξη, ή τον στέλνετε στο WhatsApp από τις Αφίξεις. Κάθε κατάλυμα έχει και μόνιμο σύνδεσμο check-in, που μπορείτε να βάλετε στα μηνύματά σας στο Airbnb ή στο Booking.com.' } },
      { tags: ['hotels'],
        q: { en: 'Which languages does it speak?', el: 'Ποιες γλώσσες μιλάει;' },
        a: { en: 'The guest app’s buttons and pages are in English, Greek, German, Italian and French, and it opens in the guest’s own language. Your own texts show in the languages you write them in. Guests can message you in any language: one tap shows you the translation. Your panel is in English or Greek.',
          el: 'Τα κουμπιά και οι σελίδες της εφαρμογής επισκεπτών είναι στα αγγλικά, ελληνικά, γερμανικά, ιταλικά και γαλλικά, και ανοίγει στη γλώσσα του επισκέπτη. Τα δικά σας κείμενα εμφανίζονται στις γλώσσες που τα γράφετε. Οι επισκέπτες σάς γράφουν σε όποια γλώσσα θέλουν: με ένα πάτημα βλέπετε τη μετάφραση. Ο πίνακας ελέγχου σας είναι στα ελληνικά ή στα αγγλικά.' } },
      { tags: ['hotels'],
        q: { en: 'Can guests pay in the app?', el: 'Μπορούν οι επισκέπτες να πληρώσουν στην εφαρμογή;' },
        a: { en: 'Not yet. Guests order and book at your prices and pay you as they do today. Online payment is on the way.',
          el: 'Όχι ακόμα. Οι επισκέπτες παραγγέλνουν και κλείνουν στις τιμές σας και σας πληρώνουν όπως και σήμερα. Οι online πληρωμές έρχονται σύντομα.' } },
    ],
  },
  {
    id: 'setup', group: { en: 'Setting up and running it', el: 'Ρύθμιση και καθημερινή χρήση' },
    items: [
      { tags: [],
        q: { en: 'What do I need to get started?', el: 'Τι χρειάζομαι για να ξεκινήσω;' },
        a: { en: 'A phone. Create your free account, add your Wi‑Fi, house information and rooms or villas, and print the QR cards. Would you rather we set it up with you? Book a demo. A ticket printer for orders is optional.',
          el: 'Ένα κινητό. Ανοίξτε δωρεάν λογαριασμό, προσθέστε το Wi‑Fi, τις πληροφορίες του καταλύματος και τα δωμάτια ή τις βίλες σας, και τυπώστε τις κάρτες QR. Προτιμάτε να το στήσουμε μαζί; Κλείστε ένα demo. Ο εκτυπωτής παραγγελιών είναι προαιρετικός.' } },
      { tags: ['villas'],
        q: { en: 'Does it work with Airbnb, Booking.com and Vrbo?', el: 'Συνεργάζεται με Airbnb, Booking.com και Vrbo;' },
        a: { en: 'Yes. Add each villa’s or room’s calendar link from Airbnb, Booking.com or Vrbo, and new bookings appear in Arrivals, with date changes and cancellations kept up to date. The platforms don’t share guests’ names, so those arrive when the guest checks in online.',
          el: 'Ναι. Προσθέστε τον σύνδεσμο ημερολογίου κάθε βίλας ή δωματίου από το Airbnb, το Booking.com ή το Vrbo, και οι νέες κρατήσεις εμφανίζονται στις Αφίξεις, με τις αλλαγές ημερομηνιών και τις ακυρώσεις πάντα ενημερωμένες. Οι πλατφόρμες δεν δίνουν τα ονόματα των επισκεπτών, οπότε αυτά έρχονται όταν ο επισκέπτης κάνει online check-in.' } },
      { tags: ['hotels'],
        q: { en: 'What happens if nobody answers a request?', el: 'Τι γίνεται αν κανείς δεν απαντήσει σε ένα αίτημα;' },
        a: { en: 'Every new request alerts your phone and plays a sound at reception. If it’s still waiting after five minutes, Thiradesk alerts the team again. After fifteen minutes it emails you as well.',
          el: 'Κάθε νέο αίτημα ειδοποιεί το κινητό σας και ακούγεται ήχος στη ρεσεψιόν. Αν περιμένει ακόμα μετά από πέντε λεπτά, το Thiradesk ειδοποιεί ξανά την ομάδα. Μετά από δεκαπέντε λεπτά σας στέλνει και email.' } },
      { tags: ['hotels'],
        q: { en: 'Can my team use it?', el: 'Μπορεί να το χρησιμοποιεί η ομάδα μου;' },
        a: { en: 'Yes. Everyone gets their own login. Let reception handle everything, or hand requests out, so housekeeping and maintenance each see their own list.',
          el: 'Ναι. Ο καθένας έχει τη δική του σύνδεση. Αφήστε τη ρεσεψιόν να τα χειρίζεται όλα ή μοιράστε τα αιτήματα, ώστε η καθαριότητα και η συντήρηση να βλέπουν η καθεμία τη λίστα της.' } },
      { tags: ['hotels'],
        q: { en: 'Do I need a ticket printer?', el: 'Χρειάζομαι εκτυπωτή παραγγελιών;' },
        a: { en: 'No. Orders always reach your phone and the panel. If you want them printed at the kitchen or bar, Thiradesk works with a low-cost thermal ticket printer.',
          el: 'Όχι. Οι παραγγελίες φτάνουν πάντα στο κινητό σας και στον πίνακα ελέγχου. Αν θέλετε να τυπώνονται στην κουζίνα ή στο μπαρ, το Thiradesk δουλεύει με έναν οικονομικό θερμικό εκτυπωτή.' } },
    ],
  },
  {
    id: 'greece', group: { en: 'Greece and the AADE', el: 'Ελλάδα και ΑΑΔΕ' },
    items: [
      { tags: ['villas'],
        q: { en: 'Does Thiradesk help with the AADE short-term stay declarations?', el: 'Βοηθά το Thiradesk με τις δηλώσεις βραχυχρόνιας μίσθωσης στην ΑΑΔΕ;' },
        a: { en: 'Yes. Private hosts must declare every short stay in the AADE registry by the 20th of the following month. Thiradesk lists the stays that are ready, works out the climate fee, VAT, municipal tax and the net amount, and puts every value next to a copy button.',
          el: 'Ναι. Οι ιδιώτες οικοδεσπότες δηλώνουν κάθε βραχυχρόνια διαμονή στο Μητρώο της ΑΑΔΕ έως τις 20 του επόμενου μήνα. Το Thiradesk δείχνει τις διαμονές που είναι έτοιμες, υπολογίζει το τέλος ανθεκτικότητας στην κλιματική κρίση, τον ΦΠΑ, τον δημοτικό φόρο και το καθαρό ποσό, και βάζει κάθε τιμή δίπλα σε ένα κουμπί αντιγραφής.' } },
      { tags: [],
        q: { en: 'Does it submit the declarations for me?', el: 'Υποβάλλει τις δηλώσεις για μένα;' },
        a: { en: 'Not yet. You file on AADE’s own site with the work already done, mark each stay as submitted, see the deadlines, and download the month as a spreadsheet for your accountant.',
          el: 'Όχι ακόμα. Κάνετε την υποβολή στη σελίδα της ΑΑΔΕ με όλη τη δουλειά έτοιμη, σημειώνετε κάθε διαμονή ως υποβληθείσα, βλέπετε τις προθεσμίες και κατεβάζετε τον μήνα σε υπολογιστικό φύλλο για τον λογιστή σας.' } },
      { tags: [],
        q: { en: 'Do hotels need the AADE page?', el: 'Χρειάζονται τα ξενοδοχεία τη σελίδα ΑΑΔΕ;' },
        a: { en: 'No. The declarations are for short-term rentals by private hosts, such as a villa on Airbnb. For a hotel or other registered business, the page stays switched off.',
          el: 'Όχι. Οι δηλώσεις αφορούν τη βραχυχρόνια μίσθωση από ιδιώτες, όπως μια βίλα στο Airbnb. Για ξενοδοχείο ή άλλη επιχείρηση η σελίδα μένει κλειστή.' } },
      { tags: [],
        q: { en: 'I’m not in Greece. Is Thiradesk for me?', el: 'Δεν είμαι στην Ελλάδα. Είναι το Thiradesk για μένα;' },
        a: { en: 'Yes. Everything works wherever your guests stay. The AADE page simply stays out of your way.',
          el: 'Ναι. Όλα λειτουργούν όπου κι αν μένουν οι επισκέπτες σας. Η σελίδα της ΑΑΔΕ απλώς δεν σας ενοχλεί.' } },
    ],
  },
  {
    id: 'data', group: { en: 'Your data', el: 'Τα δεδομένα σας' },
    items: [
      { tags: [],
        q: { en: 'Where is the data kept?', el: 'Πού φυλάσσονται τα δεδομένα;' },
        a: { en: 'On servers in the EU. Check-in details are encrypted, and there are encrypted backups every night in more than one place.',
          el: 'Σε servers στην ΕΕ. Τα στοιχεία του check-in είναι κρυπτογραφημένα, και κάθε βράδυ κρατούνται κρυπτογραφημένα αντίγραφα ασφαλείας σε περισσότερα από ένα σημεία.' } },
      { tags: ['villas'],
        q: { en: 'Do you keep copies of passports?', el: 'Κρατάτε αντίγραφα διαβατηρίων;' },
        a: { en: 'No. The passport or ID is read on the guest’s own phone. No photo or copy of the document is sent or kept: only the details the law asks for are saved, and they’re encrypted.',
          el: 'Όχι. Το διαβατήριο ή η ταυτότητα διαβάζεται στο κινητό του ίδιου του επισκέπτη. Καμία φωτογραφία ή αντίγραφο του εγγράφου δεν στέλνεται ούτε κρατιέται: αποθηκεύονται μόνο τα στοιχεία που ζητά ο νόμος, κρυπτογραφημένα.' } },
      { tags: [],
        q: { en: 'Who owns the data?', el: 'Σε ποιον ανήκουν τα δεδομένα;' },
        a: { en: 'You do. Ask for a full export of your business’s data whenever you want it.',
          el: 'Σε εσάς. Ζητήστε όποτε θέλετε πλήρη εξαγωγή των δεδομένων της επιχείρησής σας.' } },
    ],
  },
  {
    id: 'prices', group: { en: 'Prices', el: 'Τιμές' },
    items: [
      { tags: ['pricing'],
        q: { en: 'Can I start free and upgrade later?', el: 'Μπορώ να ξεκινήσω δωρεάν και να αναβαθμίσω αργότερα;' },
        a: { en: 'Yes. Your account opens in two minutes with the guest guide for one room or villa. When you want requests, chat and online check-in, ask for Pro or Hotel from your panel and we’ll call you to switch it on. Nothing you’ve set up changes.',
          el: 'Ναι. Ο λογαριασμός σας ανοίγει σε δύο λεπτά με τον οδηγό επισκεπτών για ένα δωμάτιο ή μία βίλα. Όταν θέλετε αιτήματα, συνομιλία και online check-in, ζητήστε Pro ή Hotel από τον πίνακα ελέγχου και θα σας καλέσουμε για να το ενεργοποιήσουμε. Ό,τι έχετε στήσει μένει ως έχει.' } },
      { tags: ['pricing'],
        q: { en: 'Do prices include VAT?', el: 'Οι τιμές περιλαμβάνουν ΦΠΑ;' },
        a: { en: 'No. Prices are per month in euros, and VAT is added where it applies.',
          el: 'Όχι. Οι τιμές είναι μηνιαίες σε ευρώ, και ο ΦΠΑ προστίθεται όπου ισχύει.' } },
      { tags: ['pricing'],
        q: { en: 'How do I pay?', el: 'Πώς πληρώνω;' },
        a: { en: 'We send you an invoice each month, and you pay by bank transfer.',
          el: 'Σας στέλνουμε τιμολόγιο κάθε μήνα και πληρώνετε με τραπεζική μεταφορά.' } },
      { tags: ['pricing'],
        q: { en: 'I have more than 30 rooms, or several properties.', el: 'Έχω περισσότερα από 30 δωμάτια ή περισσότερα καταλύματα.' },
        a: { en: 'Tell us about them on the contact page and we’ll put together a price.',
          el: 'Πείτε μας γι’ αυτά στη σελίδα επικοινωνίας και θα σας δώσουμε τιμή.' } },
    ],
  },
];
export const faqGroups = (lang) => FAQ_GROUPS.map((g) => ({ id: g.id, group: tr(g.group, lang), items: g.items.map((i) => ({ q: tr(i.q, lang), a: tr(i.a, lang), tags: i.tags })) }));
export const faqFor = (tag, lang = 'en') => faqGroups(lang).flatMap((g) => g.items.filter((i) => i.tags.includes(tag)));
