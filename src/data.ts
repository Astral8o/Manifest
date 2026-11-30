// Deal content and derived fields. All offers are real offers from local businesses.

/** "Today" for labels such as "Added today" and "Ends in N days". */
export const TODAY = (() => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; })();
const DAY = 864e5;
const daysSince = (d: Date) => Math.max(0, Math.round((+TODAY - +d) / DAY));
const addedLabelFor = (n: number) => (n === 0 ? 'Added today' : n === 1 ? 'Added yesterday' : `Added ${n} days ago`);
/** Next Friday–Sunday (or the current one, if it's already the weekend). */
const WEEKEND = (() => {
  const dow = TODAY.getDay();
  const fri = new Date(TODAY); fri.setDate(TODAY.getDate() + (dow === 0 ? -2 : dow === 6 ? -1 : 5 - dow));
  const sun = new Date(fri); sun.setDate(fri.getDate() + 2);
  return { fri, sun };
})();
const weekendLabel = (() => {
  const { fri, sun } = WEEKEND;
  const m = (d: Date) => ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()];
  return fri.getMonth() === sun.getMonth() ? `Fri ${fri.getDate()} – Sun ${sun.getDate()} ${m(sun)}` : `Fri ${fri.getDate()} ${m(fri)} – Sun ${sun.getDate()} ${m(sun)}`;
})();
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const fmt = (d: Date) => d.getDate() + ' ' + MON[d.getMonth()];
export const todayLabel = `${DOW[TODAY.getDay()]} ${fmt(TODAY)}`;

export const INK = '#141210';
export const CREAM = '#FFF6E5';
export const PAPER = '#FFFDF8';
export const TOMATO = '#F0412F';
export const SUN = '#FFC531';
export const PINK = '#FF8FB8';
export const LILAC = '#B79CF0';
export const LIME = '#C6E83C';
export const SKY = '#7CC6F2';
export const ORANGE = '#FF8A3D';

export type CatKey = 'food' | 'shopping' | 'beauty' | 'abroad' | 'events' | 'experiences';
export const CATS: Record<CatKey, { label: string; color: string }> = {
  food: { label: 'Food & Drink', color: TOMATO },
  shopping: { label: 'Shopping', color: SUN },
  beauty: { label: 'Beauty & Wellness', color: PINK },
  abroad: { label: 'Overseas Deals', color: SKY },
  events: { label: 'Events', color: LILAC },
  experiences: { label: 'Experiences', color: LIME },
};

export const REGIONS = ['POS & West', 'East', 'Central', 'South', 'Tobago', 'Online'] as const;
export type Region = (typeof REGIONS)[number];

export type Action = 'WhatsApp Business' | 'Show In Store' | 'Book Now' | 'Get Tickets' | 'Get Deal' | 'View Offer';
export type Format = 'In-store' | 'Online' | 'Online & in-store';

/** Real deals can be islandwide chains, which match every region filter. */
export type DealRegion = Region | 'Islandwide';

export interface Deal {
  id: string; biz: string; title: string; cat: CatKey; price: number; was: number; region: DealRegion; area: string; address: string;
  action: Action; format: Format; img: string; tags: string[]; hot: number; featured: boolean; blurb: string; when: string;
  added: number; daysLeft: number; startsIn: number; pct: number;
  catLabel: string; color: string; priceLabel: string; wasLabel: string; saveLabel: string;
  endsLabel: string; endsShort: string; endingSoon: boolean; isNew: boolean; addedLabel: string;
  validity: string; checked: string; destLabel: string; destShort: string; claimSteps: string[]; terms: string[]; hours: string; code: string;
  /** true for fictional demo content; real offers are false. */
  demo: boolean;
  /** Real product photo, served from /public. Deals without one show a striped placeholder. */
  image?: string;
  /** Shape of the photo when it isn't square, e.g. '5 / 2' for wide banners. */
  imageRatio?: string;
  /** For events and experiences: the day it happens (and the last day, if it runs longer). */
  eventDate?: Date;
  eventEnd?: Date;
  /** 'USD' for overseas online stores; everything else is TT$. */
  currency?: 'USD';
  /** Free-text time, e.g. '7pm' or 'Boards 3pm · Sails 4pm'. */
  eventTime?: string;
  /** Who performs, for search engines (comma-separated). */
  performer?: string;
  /** Short campaign tag taken from the business's own promo, e.g. 'Black Friday Week'. */
  promo?: string;
  /** Overrides the "Delivery or pickup" style label when a business works differently. */
  getIt?: string;
  /** Percent-off sales have no single price: `price` is NaN and the label carries the discount. */
  priceIsPercent?: boolean;
  /** The business's own page for the offer. When set, the claim button opens it. */
  url?: string;
  /** What the deal is, for browsing ("Pizza", "Burgers"…). */
  kind?: Kind;
  /** Who it feeds: one person, two or three sharing, or a family. */
  size?: Size;
}

export type Kind = 'pizza' | 'burger' | 'sandwich';
export const KINDS: Record<Kind, string> = { pizza: 'Pizza', burger: 'Burgers', sandwich: 'Sandwiches' };
export type Size = 'solo' | 'share' | 'family';
export const SIZES: Record<Size, string> = { solo: 'Just for me', share: 'For 2–3', family: 'Family meals' };

// ---------- Real offers ----------

/**
 * Mario's Pizzeria offers, checked against mymarios.com on 23 Nov 2026.
 * Mario's publishes no end dates and no "was" prices, so neither is shown (labels left empty).
 * `live: false` holds an offer back until its product page can be confirmed.
 */
type MariosRow = [id: string, title: string, price: number, description: string, conditions: string, slug: string, hot: number, live: boolean, kind: Kind, size: Size, extraTags?: string[]];
const MARIOS: MariosRow[] = [
  ['MAR-001', 'Burger and Slushie Combo', 43, 'Classic or veggie burger with any slushie.', '', 'burger-and-slushie-combo', 70, true, 'burger', 'solo'],
  ['MAR-002', 'Delivery Feast', 249, 'Two family specialty pizzas and Triple Cheese Stix.', 'Delivery only; delivery fee included.', 'delivery-feast', 84, true, 'pizza', 'family', ['family']],
  ['MAR-003', 'Delivery Lime', 175, 'Family specialty pizza, 2L soft drink and Triple Cheese Stix.', 'Delivery only; delivery fee included.', 'delivery-lime', 94, true, 'pizza', 'family', ['family', 'weekend']],
  ['MAR-004', 'Three Family Specialty Pizzas (Delivery Only)', 299, 'Three family specialty pizzas.', 'Delivery only; delivery fee included.', 'three-family-specialty-pizzas-copy-d629e8b9', 76, true, 'pizza', 'family', ['family']],
  ['MAR-005', 'Family Specialty and Triple Cheese Stix', 175, 'Family specialty pizza and Triple Cheese Stix.', '', 'cheesy-stix-combo-copy-daeec350', 80, true, 'pizza', 'family', ['family']],
  ['MAR-006', 'Oven Toasted Sandwich and Drink', 59, 'Any oven-toasted sandwich and a 16oz drink.', '', 'oven-toasted-sandwich-and-drink', 68, true, 'sandwich', 'solo'],
  ['MAR-007', 'Personal Two Topping Pizza, Small Snack and a Drink', 39, 'Personal pizza with two chosen toppings, small snack and 16oz drink.', '', 'personal-two-topping-pizza-small-snack-and-a-drink', 91, true, 'pizza', 'solo'],
  ['MAR-008', 'Three Burgers and Three Drinks', 99, 'Three classic or veggie burgers and three 16oz drinks.', '', 'two-burgers-and-two-drinks-copy-03ab0995', 82, true, 'burger', 'share', ['family']],
  ['MAR-009', 'Three Family Specialty Pizzas', 299, 'Three family specialty pizzas.', '', 'three-family-specialty-pizzas', 78, true, 'pizza', 'family', ['family']],
  ['MAR-010', 'Two Burgers and Two Drinks', 69, 'Two classic or veggie burgers and two 16oz drinks.', '', 'two-burgers-and-two-drinks', 86, true, 'burger', 'share', ['date']],
  ['MAR-011', 'Two Family Specialty Pizzas', 210, 'Two family specialty pizzas.', '', 'two-family-specilaty-pizzas', 79, true, 'pizza', 'family', ['family']],
  ['MAR-012', 'Two Medium Specialty Pizzas', 175, 'Two medium specialty pizzas.', '', 'two-medium-specialty-pizzas', 74, true, 'pizza', 'share'],
  ['MAR-013', 'Two Sandwiches and Two Drinks', 110, 'Two oven-toasted sandwiches and two 16oz drinks.', '', 'two-sandwiches-and-two-drinks', 72, true, 'sandwich', 'share', ['date']],
];

/** The day the Mario's offers were checked against mymarios.com. */
const MARIOS_CHECKED = new Date(2026, 10, 23);

const MARIOS_DEALS: Deal[] = MARIOS.filter((r) => r[7]).map(([code, title, price, description, conditions, slug, hot, , kind, size, extraTags = []]) => {
  const added = daysSince(MARIOS_CHECKED);
  const delivery = conditions.startsWith('Delivery only');
  const biz = "Mario's";
  const tags = ['food', ...extraTags];
  if (price <= 100) tags.push('budget');
  return {
    id: 'marios-' + code.slice(4), biz, title, cat: 'food', kind, size, price, was: 0, region: 'Islandwide',
    area: delivery ? 'Delivery islandwide' : 'Islandwide · delivery & branches',
    address: "Mario's branches across Trinidad & Tobago. Order at mymarios.com.",
    action: 'Get Deal', format: delivery ? 'Online' : 'Online & in-store', img: '', tags, hot, featured: code === 'MAR-003',
    blurb: description, when: delivery ? 'Delivery' : 'Delivery or pickup', added, daysLeft: Infinity, startsIn: 0, pct: 0,
    catLabel: CATS.food.label, color: CATS.food.color,
    priceLabel: 'TT$' + price, wasLabel: '', saveLabel: '',
    endsLabel: '', endsShort: '', endingSoon: false, isNew: added <= 2, addedLabel: addedLabelFor(added),
    validity: '',
    checked: `${fmt(MARIOS_CHECKED)} ${MARIOS_CHECKED.getFullYear()}`,
    destLabel: 'Opens the order page on mymarios.com', destShort: 'mymarios.com',
    claimSteps: [
      'Tap “Get Deal” to open this offer on mymarios.com.',
      delivery ? 'Add your delivery address. The delivery fee is already in the price.' : 'Choose delivery or pickup and pick your options.',
      "Pay Mario's directly. EventoryTT never takes payment.",
    ],
    terms: [
      ...(conditions ? [conditions] : []),
      `${description} Options as listed on Mario's site.`,
      'Confirm the price on mymarios.com before you order.',
    ],
    hours: "Hours: see mymarios.com for your nearest branch",
    code: code,
    demo: false,
    image: `/deals/marios/${code}.webp`,
    url: `https://www.mymarios.com/product/${slug}`,
  };
});

/**
 * Domino's Trinidad & Tobago coupon deals, from Domino's own promo banners (24 Nov 2026).
 * All three use the order link Domino's supplied; it opens dominos.tt with coupon BLFRIPAN.
 * No end dates or "was" prices are published, so neither is shown.
 */
const DOMINOS_CHECKED = new Date(2026, 10, 24);
const DOMINOS_URL = 'https://www.dominos.tt/en/pages/order/?couponCode_0=BLFRIPAN&partnerCode=DOMINOS&so=hp#!/locations/search/';
type DominosRow = [code: string, title: string, price: number, description: string, conditions: string[], hot: number, size: Size, featured: boolean];
const DOMINOS: DominosRow[] = [
  ['DOM-001', 'Any 1-Topping Pan Pizza', 99, 'Any 1-topping pan pizza.', ['Black Friday Week offer.', 'Free slice sauce while stocks last.', 'Coupon BLFRIPAN is applied when you order through the link.'], 97, 'share', true],
  ['DOM-002', 'The Big DeXL: XL 1-Topping Pizza, Bread Bites & 2L Drink', 129, 'XL 1-topping hand tossed pizza, bread bites and a 2L drink.', [], 89, 'family', false],
  ['DOM-003', 'The Big DeXL: XL 16" 1-Topping Pizza', 99, 'XL 16-inch 1-topping pizza.', [], 88, 'family', false],
];

const DOMINOS_DEALS: Deal[] = DOMINOS.map(([code, title, price, description, conditions, hot, size, featured]) => {
  const added = daysSince(DOMINOS_CHECKED);
  const biz = "Domino's";
  const tags = ['food', ...(size === 'family' ? ['family'] : []), ...(price <= 100 ? ['budget'] : [])];
  return {
    id: 'dominos-' + code.slice(4), biz, title, cat: 'food', kind: 'pizza', size, price, was: 0, region: 'Islandwide',
    area: 'Islandwide · delivery & carryout',
    address: "Domino's stores across Trinidad & Tobago. Order at dominos.tt.",
    action: 'Get Deal', format: 'Online & in-store', img: '', tags, hot, featured,
    blurb: description, when: 'Delivery or carryout', added, daysLeft: Infinity, startsIn: 0, pct: 0,
    catLabel: CATS.food.label, color: CATS.food.color,
    priceLabel: 'TT$' + price, wasLabel: '', saveLabel: '',
    endsLabel: '', endsShort: '', endingSoon: false, isNew: added <= 2, addedLabel: addedLabelFor(added),
    validity: '',
    checked: `${fmt(DOMINOS_CHECKED)} ${DOMINOS_CHECKED.getFullYear()}`,
    destLabel: 'Opens ordering on dominos.tt', destShort: 'dominos.tt',
    claimSteps: [
      'Tap “Get Deal” to open ordering on dominos.tt.',
      'Pick your nearest store, then choose delivery or carryout.',
      code === 'DOM-001' ? 'Choose your pan pizza and topping. The coupon is already applied.' : 'Choose this deal from the coupons and add it to your order.',
      "Pay Domino's directly. EventoryTT never takes payment.",
    ],
    terms: [
      ...conditions,
      // Wording from each banner: the pan pizza banner doesn't mention online or in-store ordering.
      code === 'DOM-001' ? 'Available for carryout and delivery.' : 'Available online and in store, for delivery or carryout.',
      'Confirm the price on dominos.tt before you order.',
    ],
    hours: "Hours: see dominos.tt for your nearest store",
    code,
    demo: false,
    image: `/deals/dominos/${code}.webp`,
    imageRatio: '5 / 2',
    promo: code === 'DOM-001' ? 'Black Friday Week' : undefined,
    url: DOMINOS_URL,
  };
});

/**
 * Beauté by KNJ (Scarborough, Tobago) Black Friday sale, from beautebyknj.com/black-friday.
 * Category discounts on selected retail items, Fri 27 and Sat 28 Nov 2026 only.
 */
const KNJ_START = new Date(2026, 10, 27), KNJ_END = new Date(2026, 10, 28), KNJ_CHECKED = new Date(2026, 10, 24);
const KNJ_DEALS: Deal[] = [(() => {
  const added = daysSince(KNJ_CHECKED);
  const daysLeft = Math.round((+KNJ_END - +TODAY) / DAY), startsIn = Math.round((+KNJ_START - +TODAY) / DAY);
  const biz = 'Beauté by KNJ';
  return {
    id: 'beautebyknj-black-friday', biz, title: 'Black Friday: up to 20% off wigs, skincare, makeup and hair',
    cat: 'beauty' as CatKey, price: NaN, was: 0, region: 'Tobago' as DealRegion, area: 'Scarborough, Tobago',
    address: 'Bill Brown Plaza, 60-62 Government House Road, Scarborough, Tobago · (868) 291-2993',
    action: 'View Offer' as Action, format: 'In-store' as Format, img: '', tags: ['weekend'], hot: 93, featured: false,
    blurb: '20% off wigs, 15% off skincare and makeup, 10% off hair and styling tools, 5% off hair products and accessories (selected retail items).',
    when: 'Fri 27 Nov · 9am–5pm, Sat 28 Nov · 9am–2pm', added, daysLeft, startsIn, pct: 20,
    catLabel: CATS.beauty.label, color: CATS.beauty.color,
    priceLabel: 'UP TO 20% OFF', wasLabel: '', saveLabel: '',
    endsLabel: startsIn > 0 ? `Starts Fri ${fmt(KNJ_START)}` : daysLeft <= 0 ? 'Ends today' : 'Ends tomorrow',
    endsShort: daysLeft <= 0 ? 'ENDS TODAY' : daysLeft === 1 ? 'ENDS TOMORROW' : `${daysLeft} DAYS LEFT`,
    endingSoon: startsIn <= 0 && daysLeft <= 3, isNew: added <= 2, addedLabel: addedLabelFor(added),
    validity: `Fri ${fmt(KNJ_START)} – Sat ${fmt(KNJ_END)} ${KNJ_END.getFullYear()}`,
    checked: `${fmt(KNJ_CHECKED)} ${KNJ_CHECKED.getFullYear()}`,
    destLabel: 'Opens the Black Friday page on beautebyknj.com', destShort: 'beautebyknj.com',
    claimSteps: [
      'Visit the shop at Bill Brown Plaza, 60-62 Government House Road, Scarborough (Fri 9am–5pm, Sat 9am–2pm).',
      'Or tap “View Offer”, add items to your cart and reserve them for collection. Nothing is paid online.',
      'Collect and pay in store by Monday 30 November to keep the Black Friday price.',
    ],
    terms: [
      'Wigs 20% off · Skincare 15% · Makeup 15% · Hair 10% · Hair rods, nail polish, styling tools 10% · Hair products and accessories 5%.',
      'Discounts apply to selected retail items in these categories, on Friday 27 and Saturday 28 November 2026 only.',
      'Sale prices show on the site from midnight on Friday 27 November.',
      'Online reservations made on 27–28 November keep the Black Friday price when collected by Monday 30 November.',
      'Salon services, body care and wig caps are not included. Cannot be combined with any other offer.',
    ],
    hours: 'Black Friday hours: Fri 9am–5pm, Sat 9am–2pm',
    code: 'BKJ-001', demo: false,
    image: '/deals/beautebyknj/BKJ-001.webp',
    url: 'https://beautebyknj.com/black-friday/',
    promo: 'Black Friday', getIt: 'In store or reserve & collect', priceIsPercent: true,
  };
})()];

/**
 * Sacha Cosmetics Black Friday sale ("up to 50% off" banner), prices as supplied on 24 Nov 2026.
 * Prices are assumed to be TTD. No end date was published.
 */
const SACHA_CHECKED = new Date(2026, 10, 24);
const SACHA_URL = 'https://www.shopsacha.com/en/';
type SachaRow = [code: string, title: string, price: number, was: number, description: string, hot: number];
const SACHA: SachaRow[] = [
  ['SAC-001', 'Cream-to-Powder Foundation', 75, 100, 'Sacha cream-to-powder foundation.', 90],
  ['SAC-002', 'Compact Face Powder', 71.25, 95, 'Sacha compact face powder.', 88],
  ['SAC-003', 'Three Mini Lip Velvets', 100, 0, 'Three mini Sacha lip velvets.', 86],
  ['SAC-004', 'Setting Powder', 94.5, 105, 'Sacha setting powder.', 84],
];
const usd = (n: number) => 'US$' + n.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });
const money = (n: number) => 'TT$' + n.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });
const SACHA_DEALS: Deal[] = SACHA.map(([code, title, price, was, description, hot]) => {
  const added = daysSince(SACHA_CHECKED);
  const pct = was ? Math.round(((was - price) / was) * 100) : 0;
  const biz = 'Sacha Cosmetics';
  return {
    id: 'sacha-' + code.slice(4), biz, title, cat: 'beauty' as CatKey, price, was, region: 'Online' as DealRegion,
    area: 'Online · shopsacha.com', address: 'Shop online at shopsacha.com.',
    action: 'Get Deal' as Action, format: 'Online' as Format, img: '', tags: price <= 100 ? ['budget'] : [], hot, featured: false,
    blurb: description, when: 'Online', added, daysLeft: Infinity, startsIn: 0, pct,
    catLabel: CATS.beauty.label, color: CATS.beauty.color,
    priceLabel: money(price), wasLabel: was ? money(was) : '', saveLabel: was ? `Save ${money(was - price)} (${pct}%)` : '',
    endsLabel: '', endsShort: '', endingSoon: false, isNew: added <= 2, addedLabel: addedLabelFor(added),
    validity: '', checked: `${fmt(SACHA_CHECKED)} ${SACHA_CHECKED.getFullYear()}`,
    destLabel: 'Opens shopsacha.com', destShort: 'shopsacha.com',
    claimSteps: [
      'Tap “Get Deal” to open shopsacha.com.',
      `Find the ${title.toLowerCase()} in the Black Friday sale and add it to your cart.`,
      'Pay Sacha Cosmetics directly. EventoryTT never takes payment.',
    ],
    terms: [
      'Part of the Sacha Cosmetics Black Friday sale (up to 50% off).',
      'Shades and stock as listed on Sacha’s site.',
      'Confirm the price on shopsacha.com before you order.',
    ],
    hours: 'Order online any time',
    code, demo: false,
    image: '/deals/sacha/black-friday.webp',
    url: SACHA_URL,
    promo: 'Black Friday', getIt: 'Order online',
  };
});

// ---------- Shared builder for new deals ----------

interface DealInput {
  id: string; biz: string; title: string; cat: CatKey; blurb: string; url: string; destShort: string;
  /** Price in TTD; omit for percent-off sales or events and give `priceLabel` instead. */
  price?: number; was?: number; priceLabel?: string; pct?: number;
  region: DealRegion; area: string; address: string; getIt: string; format: Format; action?: Action;
  checked: Date; start?: Date; end?: Date; time?: string; performer?: string; currency?: 'USD'; hot: number; tags?: string[]; promo?: string;
  claimSteps: string[]; terms: string[]; hours?: string; image?: string; imageRatio?: string; featured?: boolean;
  /** Held back until a photo or the details are confirmed. */
  live: boolean;
}

function makeDeal(o: DealInput): Deal & { live: boolean } {
  const cur = o.currency === 'USD' ? usd : money;
  const added = daysSince(o.checked);
  const startsIn = o.start ? Math.round((+o.start - +TODAY) / DAY) : 0;
  const daysLeft = o.end ? Math.round((+o.end - +TODAY) / DAY) : Infinity;
  const hasPrice = o.price !== undefined;
  const was = o.was ?? 0;
  const pct = o.pct ?? (hasPrice && was ? Math.round(((was - o.price!) / was) * 100) : 0);
  const fmtDay = (d: Date) => `${DOW[d.getDay()]} ${fmt(d)}`;
  // Events show when they happen ("Sat 26 Dec · 7pm") instead of a countdown.
  const isEvent = (o.cat === 'events' || o.cat === 'experiences') && !!o.start;
  const eventWhen = isEvent
    ? `${fmtDay(o.start!)}${o.end && +o.end !== +o.start! ? ` – ${fmtDay(o.end)}` : ''}${o.time ? ` · ${o.time}` : ''}`
    : '';
  return {
    id: o.id, biz: o.biz, title: o.title, cat: o.cat, price: hasPrice ? o.price! : NaN, was, region: o.region, area: o.area, address: o.address,
    action: o.action ?? 'Get Deal', format: o.format, img: o.title.toLowerCase(), tags: [...(o.tags ?? []), ...(hasPrice && o.price! <= 100 ? ['budget'] : [])],
    hot: o.hot, featured: o.featured ?? false, blurb: o.blurb, when: o.getIt, added, daysLeft, startsIn, pct,
    catLabel: CATS[o.cat].label, color: CATS[o.cat].color,
    priceLabel: o.priceLabel ?? (hasPrice ? (o.price === 0 ? 'FREE' : cur(o.price!)) : ''), wasLabel: was ? cur(was) : '',
    saveLabel: hasPrice && was ? `Save ${cur(was - o.price!)} (${pct}%)` : '',
    endsLabel: isEvent ? eventWhen : startsIn > 0 ? `Starts ${fmtDay(o.start!)}` : !o.end ? '' : daysLeft <= 0 ? 'Ends today' : daysLeft === 1 ? 'Ends tomorrow' : daysLeft <= 7 ? `Ends in ${daysLeft} days` : `Valid until ${fmt(o.end)}`,
    endsShort: daysLeft <= 0 ? 'ENDS TODAY' : daysLeft === 1 ? 'ENDS TOMORROW' : `${daysLeft} DAYS LEFT`,
    endingSoon: !isEvent && !!o.end && startsIn <= 0 && daysLeft <= 3, isNew: !isEvent && added <= 2, addedLabel: addedLabelFor(added),
    validity: isEvent ? `${fmtDay(o.start!)} ${o.start!.getFullYear()}${o.end && +o.end !== +o.start! ? ` – ${fmtDay(o.end)}` : ''}${o.time ? ` · ${o.time}` : ''}` : o.start && o.end ? `${fmtDay(o.start)} – ${fmtDay(o.end)} ${o.end.getFullYear()}` : o.end ? `Until ${fmtDay(o.end)} ${o.end.getFullYear()}` : '',
    checked: `${fmt(o.checked)} ${o.checked.getFullYear()}`,
    destLabel: `Opens ${o.destShort}`, destShort: o.destShort,
    claimSteps: o.claimSteps, terms: o.terms, hours: o.hours ?? '', code: o.id, demo: false,
    image: o.image, imageRatio: o.imageRatio, url: o.url, promo: o.promo, getIt: o.getIt,
    priceIsPercent: !hasPrice, live: o.live,
    eventDate: isEvent ? o.start : undefined, eventEnd: isEvent ? o.end ?? o.start : undefined, eventTime: isEvent ? o.time : undefined, performer: o.performer, currency: o.currency,
  };
}

/** Deals from the 24 Nov 2026 roundup. Held back (`live: false`) until their photos arrive. */
const NOV24 = new Date(2026, 10, 24);
const COURTS_URL = 'https://www.courts.com/trinidadandtobago';
const courts = (id: string, title: string, price: number, was: number, blurb: string, hot: number) => makeDeal({
  id: 'courts-' + id, biz: 'Courts', title, cat: 'shopping', blurb, price, was, url: COURTS_URL, destShort: 'courts.com',
  region: 'Islandwide', area: 'Courts stores islandwide · online', address: 'Courts stores across Trinidad & Tobago, and online at courts.com/trinidadandtobago.',
  getIt: 'In store or online', format: 'Online & in-store', checked: NOV24, hot, promo: 'Black Friday',
  claimSteps: ['Tap “Get Deal” to open Courts online, or visit any Courts store.', 'Ask about delivery and payment plans at checkout.', 'Pay Courts directly. EventoryTT never takes payment.'],
  terms: ['Courts Black Friday price, while stock lasts. Courts also runs a Cyber Monday sale (Mon 30 Nov).', 'Stock and prices set by Courts. Check before you go.'],
  live: false,
});
const NEW_DEALS = [
  makeDeal({
    id: 'bm-electronics-black-friday-laundry', biz: 'BM Electronics', title: 'Black Friday washers and dryers from TT$3,499', cat: 'shopping',
    blurb: '12 kg washer TT$3,499, 17 kg washer TT$3,999, and 20 kg dryers TT$4,599.',
    price: 3499, priceLabel: 'FROM TT$3,499', promo: 'Black Friday',
    url: `https://wa.me/18682809737?text=${encodeURIComponent('Hi BM Electronics, I saw your Black Friday washer and dryer deals on EventoryTT.')}`,
    destShort: 'WhatsApp', action: 'WhatsApp Business', region: 'East', area: 'Trincity Business Park',
    address: 'Lot 1 & 2, Trincity Boulevard, Trincity Business Park, Trincity.', getIt: 'In store', format: 'In-store',
    checked: new Date(2026, 10, 28), start: new Date(2026, 10, 27), end: new Date(2026, 10, 29), hot: 80, tags: ['weekend'],
    image: '/deals/bmelectronics/black-friday-laundry.webp', imageRatio: '1080 / 1346',
    hours: 'Open Sundays 29 Nov – 20 Dec, 10am–4pm',
    claimSteps: ['Tap to WhatsApp BM Electronics, or call (868) 797-9010.', 'Visit the store at Trincity Business Park.', 'Pay BM Electronics directly.'],
    terms: ['Black Friday prices from 27 to 29 November 2026.', '12 kg washer TT$3,499 · 17 kg washer TT$3,999 · 20 kg dryer TT$4,599.', 'Stock and prices set by BM Electronics.'],
    live: true,
  }),
  makeDeal({
    id: 'pricesmart-smart-week', biz: 'PriceSmart', title: 'Smart Week: member savings on tech, home and seasonal', cat: 'shopping',
    blurb: 'A week of limited-time member prices on tech, home and seasonal items, in club and online.',
    priceLabel: 'SMART WEEK', promo: 'Members only', url: 'https://www.pricesmart.com/en-tt/smart-week', destShort: 'pricesmart.com',
    region: 'Islandwide', area: 'PriceSmart clubs · online', address: 'PriceSmart clubs in Trinidad, and online at pricesmart.com.', getIt: 'In club or online', format: 'Online & in-store',
    checked: new Date(2026, 10, 26), start: new Date(2026, 10, 23), end: new Date(2026, 10, 29), hot: 82, tags: ['weekend'],
    image: '/deals/pricesmart/smart-week.webp',
    claimSteps: ['Tap “Get Deal” to see this week’s Smart Week prices.', 'Shop in club or online with your PriceSmart membership.', 'Pay PriceSmart directly.'],
    terms: ['Runs 23 to 29 November 2026.', 'PriceSmart members only. Items and stock set by PriceSmart.'],
    live: true,
  }),
  makeDeal({
    id: 'kelvin-ghany-warehouse-sale', biz: 'Kelvin Ghany Enterprises', title: 'Four-day warehouse sale: building materials and tools', cat: 'shopping',
    blurb: 'Warehouse sale on building materials, tools and other products. Four days only, Friday 27 to Monday 30 November.',
    priceLabel: 'WAREHOUSE SALE', promo: 'Warehouse sale', url: 'https://www.google.com/maps/search/?api=1&query=Kelvin+Ghany+Enterprises+Ltd+Trinidad',
    destShort: 'Google Maps', action: 'View Offer', region: 'Islandwide', area: 'Kelvin Ghany Enterprises warehouse', address: 'Kelvin Ghany Enterprises Ltd warehouse, Trinidad.',
    getIt: 'In store', format: 'In-store', checked: new Date(2026, 10, 26), start: new Date(2026, 10, 27), end: new Date(2026, 10, 30), hot: 76, tags: ['weekend'],
    image: '/deals/kelvinghany/warehouse-sale.webp', imageRatio: '2000 / 651',
    claimSteps: ['Tap “View Offer” to find the warehouse on Google Maps.', 'Visit between Friday 27 and Monday 30 November.', 'Pay Kelvin Ghany Enterprises directly.'],
    terms: ['Four days only: 27 to 30 November 2026.', 'Products, prices and stock set by Kelvin Ghany Enterprises.'],
    live: true,
  }),
  makeDeal({
    id: 'country-house-jta-cart-up-win', biz: 'Country House', title: 'Cart Up & Win: spend TT$50 on Country House at JTA', cat: 'food',
    blurb: 'Spend TT$50 or more on Country House products at JTA Supermarkets and enter to win a Samsung 55" UHD TV, 2 months of Country House groceries, or one of five TT$250 JTA vouchers.',
    priceLabel: 'WIN A 55" TV', promo: 'Contest', url: 'https://www.instagram.com/hadcodistribution/', destShort: 'instagram.com', action: 'View Offer',
    region: 'Islandwide', area: 'JTA Supermarkets, all branches', address: 'Any JTA Supermarkets branch.', getIt: 'In store at JTA', format: 'In-store',
    checked: new Date(2026, 10, 25), start: new Date(2026, 10, 20), end: new Date(2026, 11, 31), hot: 78, tags: ['family'],
    image: '/deals/countryhouse/cart-up-win.webp', imageRatio: '1080 / 1322',
    claimSteps: ['Spend TT$50 or more on Country House products at any JTA Supermarkets branch.', 'Fill in the entry form printed at the end of your bill.', 'Drop it in the entry box in store.'],
    terms: ['1st prize: Samsung 55" Crystal UHD TV. 2nd prize: Country House groceries for 2 months. 3rd prize: one of five TT$250 JTA vouchers, one winner per branch.', 'Runs 20 November to 31 December 2026.', 'Approved by the NLCB. Full rules from Country House and JTA Supermarkets.'],
    live: true,
  }),
  makeDeal({
    id: 'courts-tcl-23-side-by-side-fridge', biz: 'Courts', title: 'TCL 23 Cu. Ft. Side by Side Refrigerator', cat: 'shopping', blurb: '23 cu. ft. side-by-side refrigerator. Model 312123.',
    price: 6999, was: 8499, url: COURTS_URL, destShort: 'courts.com', region: 'Islandwide', area: 'Courts stores islandwide · online',
    address: 'Courts stores across Trinidad & Tobago, and online at courts.com/trinidadandtobago.', getIt: 'In store or online', format: 'Online & in-store',
    checked: NOV24, hot: 88, image: '/deals/courts/tcl-fridge.webp', imageRatio: '1000 / 935',
    claimSteps: ['Tap “Get Deal” to open Courts online, or visit any Courts store.', 'Ask about delivery and payment plans at checkout.', 'Pay Courts directly. EventoryTT never takes payment.'],
    terms: ['Sale price from Courts, while stock lasts.', 'Stock, delivery and payment plans set by Courts.'],
    live: true,
  }),
  makeDeal({
    id: 'courts-mabe-17kg-washer', biz: 'Courts', title: 'Mabe 17 KG Top Load Washer', cat: 'shopping', blurb: '17 kg top load washing machine. Model 301150.',
    price: 3899, was: 4399, url: COURTS_URL, destShort: 'courts.com', region: 'Islandwide', area: 'Courts stores islandwide · online',
    address: 'Courts stores across Trinidad & Tobago, and online at courts.com/trinidadandtobago.', getIt: 'In store or online', format: 'Online & in-store',
    checked: NOV24, hot: 84, image: '/deals/courts/mabe-washer.webp', imageRatio: '1000 / 565',
    claimSteps: ['Tap “Get Deal” to open Courts online, or visit any Courts store.', 'Ask about delivery and payment plans at checkout.', 'Pay Courts directly. EventoryTT never takes payment.'],
    terms: ['Sale price from Courts, while stock lasts.', 'Stock, delivery and payment plans set by Courts.'],
    live: true,
  }),
  makeDeal({
    id: 'courts-mabe-30in-6-burner-stove', biz: 'Courts', title: 'Mabe 30" 6 Burner Black & Silver Stove', cat: 'shopping', blurb: '30-inch 6-burner gas stove in black and silver. Model 32218D.',
    price: 2499, was: 3299, url: COURTS_URL, destShort: 'courts.com', region: 'Islandwide', area: 'Courts stores islandwide · online',
    address: 'Courts stores across Trinidad & Tobago, and online at courts.com/trinidadandtobago.', getIt: 'In store or online', format: 'Online & in-store',
    checked: NOV24, hot: 83, image: '/deals/courts/mabe-stove.webp', imageRatio: '644 / 1000',
    claimSteps: ['Tap “Get Deal” to open Courts online, or visit any Courts store.', 'Ask about delivery and payment plans at checkout.', 'Pay Courts directly. EventoryTT never takes payment.'],
    terms: ['Sale price from Courts, while stock lasts.', 'Stock, delivery and payment plans set by Courts.'],
    live: true,
  }),
  makeDeal({
    id: 'courts-mastertech-microwave', biz: 'Courts', title: 'Mastertech 0.7 ft³ White Microwave', cat: 'shopping', blurb: '0.7 cubic foot white microwave. Model 32600003.',
    price: 499, was: 799, url: COURTS_URL, destShort: 'courts.com', region: 'Islandwide', area: 'Courts stores islandwide · online',
    address: 'Courts stores across Trinidad & Tobago, and online at courts.com/trinidadandtobago.', getIt: 'In store or online', format: 'Online & in-store',
    checked: NOV24, hot: 81, image: '/deals/courts/mastertech-microwave.webp', imageRatio: '1000 / 565',
    claimSteps: ['Tap “Get Deal” to open Courts online, or visit any Courts store.', 'Ask about delivery and payment plans at checkout.', 'Pay Courts directly. EventoryTT never takes payment.'],
    terms: ['Sale price from Courts, while stock lasts.', 'Stock, delivery and payment plans set by Courts.'],
    live: true,
  }),
  makeDeal({
    id: 'courts-arizona-kitchen-hutch', biz: 'Courts', title: 'Arizona 4-Door Kitchen Hutch', cat: 'shopping', blurb: '4-door kitchen hutch with glass display doors and drawers. Model DMT0B5.',
    price: 3199, was: 3699, url: COURTS_URL, destShort: 'courts.com', region: 'Islandwide', area: 'Courts stores islandwide · online',
    address: 'Courts stores across Trinidad & Tobago, and online at courts.com/trinidadandtobago.', getIt: 'In store or online', format: 'Online & in-store',
    checked: NOV24, hot: 84, image: '/deals/courts/arizona-hutch.webp', imageRatio: '2 / 3',
    claimSteps: ['Tap “Get Deal” to open Courts online, or visit any Courts store.', 'Ask about delivery and payment plans at checkout.', 'Pay Courts directly. EventoryTT never takes payment.'],
    terms: ['Sale price from Courts, while stock lasts.', 'Stock, delivery and payment plans set by Courts.'],
    live: true,
  }),
  makeDeal({
    id: 'courts-serta-midnight-magic-divan', biz: 'Courts', title: 'Serta Midnight Magic Pillow Top Divan', cat: 'shopping', blurb: 'Serta Midnight Magic pillow top mattress and divan. Model BMT371.',
    price: 2199, was: 3999, url: COURTS_URL, destShort: 'courts.com', region: 'Islandwide', area: 'Courts stores islandwide · online',
    address: 'Courts stores across Trinidad & Tobago, and online at courts.com/trinidadandtobago.', getIt: 'In store or online', format: 'Online & in-store',
    checked: NOV24, hot: 87, image: '/deals/courts/serta-divan.webp', imageRatio: '2 / 3',
    claimSteps: ['Tap “Get Deal” to open Courts online, or visit any Courts store.', 'Ask about delivery and payment plans at checkout.', 'Pay Courts directly. EventoryTT never takes payment.'],
    terms: ['Sale price from Courts, while stock lasts.', 'Stock, delivery and payment plans set by Courts.'],
    live: true,
  }),
  makeDeal({
    id: 'courts-yanes-recliner', biz: 'Courts', title: 'Yanes Push Back Manual Recliner', cat: 'shopping', blurb: 'Push back manual recliner with cup holders. Model LPT3FE.',
    price: 1699, was: 1999, url: COURTS_URL, destShort: 'courts.com', region: 'Islandwide', area: 'Courts stores islandwide · online',
    address: 'Courts stores across Trinidad & Tobago, and online at courts.com/trinidadandtobago.', getIt: 'In store or online', format: 'Online & in-store',
    checked: NOV24, hot: 81, image: '/deals/courts/yanes-recliner.webp', imageRatio: '2 / 3',
    claimSteps: ['Tap “Get Deal” to open Courts online, or visit any Courts store.', 'Ask about delivery and payment plans at checkout.', 'Pay Courts directly. EventoryTT never takes payment.'],
    terms: ['Sale price from Courts, while stock lasts.', 'Stock, delivery and payment plans set by Courts.'],
    live: true,
  }),
  makeDeal({
    id: 'courts-quattro-cookware-7pc', biz: 'Courts', title: 'Quattro 7pc Nonstick Cookware Set', cat: 'shopping', blurb: '7-piece nonstick cookware set with glass lids. Model 8301E5.',
    price: 349, was: 449, url: COURTS_URL, destShort: 'courts.com', region: 'Islandwide', area: 'Courts stores islandwide · online',
    address: 'Courts stores across Trinidad & Tobago, and online at courts.com/trinidadandtobago.', getIt: 'In store or online', format: 'Online & in-store',
    checked: NOV24, hot: 80, image: '/deals/courts/quattro-cookware.webp', imageRatio: '2 / 3',
    claimSteps: ['Tap “Get Deal” to open Courts online, or visit any Courts store.', 'Ask about delivery and payment plans at checkout.', 'Pay Courts directly. EventoryTT never takes payment.'],
    terms: ['Sale price from Courts, while stock lasts.', 'Stock, delivery and payment plans set by Courts.'],
    live: true,
  }),
  makeDeal({
    id: 'courts-honor-x6c-256gb', biz: 'Courts', title: 'Honor X6C 256GB Smartphone', cat: 'shopping', blurb: 'Honor X6C smartphone with 256GB storage. Model 4590BD.',
    price: 1349, was: 1399, url: COURTS_URL, destShort: 'courts.com', region: 'Islandwide', area: 'Courts stores islandwide · online',
    address: 'Courts stores across Trinidad & Tobago, and online at courts.com/trinidadandtobago.', getIt: 'In store or online', format: 'Online & in-store',
    checked: NOV24, hot: 84, image: '/deals/courts/honor-x6c.webp', imageRatio: '1000 / 424',
    claimSteps: ['Tap “Get Deal” to open Courts online, or visit any Courts store.', 'Ask about delivery and payment plans at checkout.', 'Pay Courts directly. EventoryTT never takes payment.'],
    terms: ['Sale price from Courts, while stock lasts.', 'Stock, delivery and payment plans set by Courts.'],
    live: true,
  }),
  makeDeal({
    id: 'courts-radioshack-15-speaker', biz: 'Courts', title: 'RadioShack 15" 2-Way Active Speaker', cat: 'shopping', blurb: '15-inch 2-way active speaker, 20,000W PMPO. Model R40076.',
    price: 1599, was: 2199, url: COURTS_URL, destShort: 'courts.com', region: 'Islandwide', area: 'Courts stores islandwide · online',
    address: 'Courts stores across Trinidad & Tobago, and online at courts.com/trinidadandtobago.', getIt: 'In store or online', format: 'Online & in-store',
    checked: NOV24, hot: 83, image: '/deals/courts/radioshack-speaker.webp', imageRatio: '1000 / 424',
    claimSteps: ['Tap “Get Deal” to open Courts online, or visit any Courts store.', 'Ask about delivery and payment plans at checkout.', 'Pay Courts directly. EventoryTT never takes payment.'],
    terms: ['Sale price from Courts, while stock lasts.', 'Stock, delivery and payment plans set by Courts.'],
    live: true,
  }),
  makeDeal({
    id: 'courts-marissa-living-room', biz: 'Courts', title: 'Marissa 3-Piece Living Room Set with USB', cat: 'shopping', blurb: '3-piece living room set with USB charging. Model LHT3CD.',
    price: 8999, was: 9999, url: COURTS_URL, destShort: 'courts.com', region: 'Islandwide', area: 'Courts stores islandwide · online',
    address: 'Courts stores across Trinidad & Tobago, and online at courts.com/trinidadandtobago.', getIt: 'In store or online', format: 'Online & in-store',
    checked: NOV24, hot: 88, image: '/deals/courts/marissa.webp', imageRatio: '1000 / 430',
    claimSteps: ['Tap “Get Deal” to open Courts online, or visit any Courts store.', 'Ask about delivery and payment plans at checkout.', 'Pay Courts directly. EventoryTT never takes payment.'],
    terms: ['Sale price from Courts, while stock lasts.', 'Stock, delivery and payment plans set by Courts.'],
    live: true,
  }),
  makeDeal({
    id: 'courts-skempton-dining-set', biz: 'Courts', title: 'Skempton Rectangular Dining Set, 6 Chairs', cat: 'shopping', blurb: 'Rectangular dining table with 6 chairs. Model DAT06B.',
    price: 6999, was: 8999, url: COURTS_URL, destShort: 'courts.com', region: 'Islandwide', area: 'Courts stores islandwide · online',
    address: 'Courts stores across Trinidad & Tobago, and online at courts.com/trinidadandtobago.', getIt: 'In store or online', format: 'Online & in-store',
    checked: NOV24, hot: 86, image: '/deals/courts/skempton.webp', imageRatio: '1000 / 430',
    claimSteps: ['Tap “Get Deal” to open Courts online, or visit any Courts store.', 'Ask about delivery and payment plans at checkout.', 'Pay Courts directly. EventoryTT never takes payment.'],
    terms: ['Sale price from Courts, while stock lasts.', 'Stock, delivery and payment plans set by Courts.'],
    live: true,
  }),
  makeDeal({
    id: 'courts-quattro-charcoal-grill', biz: 'Courts', title: 'Quattro Charcoal Grill with Thermometer', cat: 'shopping', blurb: 'Charcoal grill with a built-in thermometer and side shelves. Model 3290D5.',
    price: 1199, was: 0, url: COURTS_URL, destShort: 'courts.com', region: 'Islandwide', area: 'Courts stores islandwide · online',
    address: 'Courts stores across Trinidad & Tobago, and online at courts.com/trinidadandtobago.', getIt: 'In store or online', format: 'Online & in-store',
    checked: NOV24, hot: 82, image: '/deals/courts/quattro-grill.webp', imageRatio: '1000 / 424',
    claimSteps: ['Tap “Get Deal” to open Courts online, or visit any Courts store.', 'Ask about delivery and payment plans at checkout.', 'Pay Courts directly. EventoryTT never takes payment.'],
    terms: ['Sale price from Courts, while stock lasts.', 'Stock, delivery and payment plans set by Courts.'],
    live: true,
  }),
  makeDeal({
    id: 'courts-black-friday', biz: 'Courts', title: 'Black Friday at Courts: up to 40% off', cat: 'shopping',
    blurb: 'Up to 40% off across Courts for Black Friday: furniture, appliances, electronics and more.', priceLabel: 'UP TO 40% OFF', pct: 40,
    url: COURTS_URL, destShort: 'courts.com', region: 'Islandwide', area: 'Courts stores islandwide · online',
    address: 'Courts stores across Trinidad & Tobago, and online at courts.com/trinidadandtobago.', getIt: 'In store or online', format: 'Online & in-store',
    checked: NOV24, hot: 92, promo: 'Black Friday', image: '/deals/courts/black-friday.webp', imageRatio: '1000 / 615',
    claimSteps: ['Tap “Get Deal” to browse the sale online, or visit any Courts store.', 'Discounts are already shown on sale items.', 'Pay Courts directly. EventoryTT never takes payment.'],
    terms: ['Up to 40% off selected items; the discount varies by item.', 'Courts also runs a Cyber Monday sale (Mon 30 Nov).', 'Stock and prices set by Courts.'],
    live: true,
  }),
  courts('tcl-65-qled', 'TCL 65" 4K QLED TV', 4999, 6999, 'TCL 65-inch 4K QLED smart TV.', 89),
  courts('tcl-washer-dryer', 'TCL Washer + Dryer', 3499, 4999, 'TCL washer and dryer set.', 85),
  courts('mastertech-coffee', 'Mastertech Coffee Maker', 169, 349, 'Mastertech coffee maker.', 80),
  makeDeal({
    id: 'digicel-a07-postpaid', biz: 'Digicel', title: 'Samsung A07 for TT$1 with a Postpaid My Choice Plan', cat: 'shopping',
    blurb: 'Samsung Galaxy A07 for $1 when you sign up for a Postpaid My Choice Plan.', price: 1, url: 'https://www.digicelgroup.com/tt', destShort: 'digicelgroup.com/tt',
    region: 'Islandwide', area: 'Digicel stores islandwide', address: 'Digicel stores across Trinidad & Tobago.', getIt: 'In-store sign-up only', format: 'In-store',
    action: 'View Offer', checked: NOV24, hot: 87,
    claimSteps: ['Visit a Digicel store (in-store sign-up only).', 'Sign up for a Postpaid My Choice Plan.', 'Get the Samsung A07 for $1. Plan charges apply.'],
    terms: ['Requires a Postpaid My Choice Plan; plan costs and contract terms set by Digicel.', 'In-store sign-up only.'],
    live: false,
  }),
  makeDeal({
    id: 'digicel-fibre-families', biz: 'Digicel', title: '30% off Digicel Fibre for families', cat: 'shopping',
    blurb: '30% off Digicel Fibre home internet for families.', priceLabel: '30% OFF', pct: 30, url: 'https://www.digicelgroup.com/tt', destShort: 'digicelgroup.com/tt',
    region: 'Islandwide', area: 'Where Digicel Fibre is available', address: 'Digicel Fibre service areas in Trinidad & Tobago.', getIt: 'Home internet', format: 'Online & in-store',
    action: 'View Offer', checked: NOV24, hot: 78, tags: ['family'],
    claimSteps: ['Tap “View Offer” for Digicel Fibre plans, or visit a Digicel store.', 'Check that Fibre is available at your address.', 'Sign up and ask for the families discount.'],
    terms: ['Discount and eligibility set by Digicel.'],
    live: false,
  }),
  makeDeal({
    id: 'north-shore-optical-packages', biz: 'North Shore Optical', title: 'Complete eyewear packages from TT$695', cat: 'beauty',
    blurb: 'Complete eyewear packages (frames and lenses) starting at $695.', price: 695, priceLabel: 'FROM TT$695', url: 'https://northshoreopticaltt.com', destShort: 'northshoreopticaltt.com',
    region: 'POS & West', area: 'See northshoreopticaltt.com', address: 'See northshoreopticaltt.com for location and hours.', getIt: 'In store', format: 'In-store',
    action: 'View Offer', checked: NOV24, hot: 70,
    claimSteps: ['Tap “View Offer” to see the packages and book.', 'Choose your frames and lenses in store.', 'Pay North Shore Optical directly.'],
    terms: ['Ongoing offer. What’s included in each package is set by North Shore Optical.'],
    live: false,
  }),
].filter((d) => d.live);

// ---------- Events (Things to Do) ----------

const ISLAND = (slug: string) => `https://islandetickets.com/event/${slug}`;
const on = (m: number, day: number, y = 2026) => new Date(y, m - 1, day);
const EVENTS_CHECKED = new Date(2026, 10, 25);

interface EventInput {
  id: string; title: string; biz: string; blurb: string; date: Date; end?: Date; time?: string;
  area: string; region: DealRegion; url: string; destShort?: string; action?: Action; cat?: CatKey;
  price?: number; priceLabel?: string; tags: string[]; image?: string; imageRatio?: string; terms?: string[]; performer?: string;
}

const STEPS: Partial<Record<Action, string[]>> = {
  'Get Tickets': ['Tap “Get Tickets” to open the official ticketing page.', 'Buy your tickets there. Prices are shown on the event page.', 'Bring your e-ticket on the day.'],
  'Book Now': ['Tap “Book Now” to open the booking page.', 'Pick your date and pay the organiser directly.', 'Check the meeting point and time before you go.'],
  'View Offer': ['Tap “View Offer” for the organiser’s details.', 'Check times and entry before you go.'],
};

const ev = (o: EventInput) => {
  const action = o.action ?? 'Get Tickets';
  return makeDeal({
    id: o.id, biz: o.biz, title: o.title, cat: o.cat ?? 'events', blurb: o.blurb, url: o.url,
    destShort: o.destShort ?? 'islandetickets.com', action, price: o.price, priceLabel: o.priceLabel ?? (o.price === undefined ? 'TICKETS' : undefined),
    region: o.region, area: o.area, address: o.area, format: 'In-store',
    getIt: o.price === 0 ? 'Free entry' : action === 'Book Now' ? 'Book online' : action === 'View Offer' ? 'More info' : 'Tickets online',
    checked: EVENTS_CHECKED, start: o.date, end: o.end ?? o.date, time: o.time, hot: 40, tags: o.tags, image: o.image, imageRatio: o.imageRatio, performer: o.performer,
    claimSteps: STEPS[action] ?? [], hours: o.time ? `${o.time}` : undefined,
    terms: [...(o.terms ?? []), 'Times, prices and line-up are set by the organiser and can change.', 'EventoryTT doesn’t sell tickets.'],
    live: true,
  });
};

const EVENTS = [
  ev({ id: 'iconography-david-rudder', performer: 'David Rudder', image: '/events/david-rudder.webp', title: 'Iconography: David Rudder', biz: 'Iconography', date: on(11, 25), time: 'Doors 6pm · Show 7pm',
    blurb: 'A screening of the fourth episode of the documentary series on the life and music of calypsonian King David Rudder, with an exhibition by The Sign Man.',
    area: 'Queen’s Hall, St. Ann’s', region: 'POS & West', url: ISLAND('ICONOGRAPHY-David-Rudder'), tags: ['date', 'events'] }),
  ev({ id: 'ttma-christmas-popup', image: '/events/ttma-popup.webp', imageRatio: '16 / 9', title: 'TTMA Christmas Pop-Up & Parang', biz: 'TTMA', date: on(11, 28), end: on(11, 29), time: '10am–6pm',
    blurb: 'Local makers selling made-in-T&T goods, with parang, just in time for Christmas.', area: 'Centre of Excellence, Macoya', region: 'East',
    url: 'https://ttma.com/popupshop/', destShort: 'ttma.com', action: 'View Offer', priceLabel: 'POP-UP SHOP', tags: ['family', 'parang', 'events'] }),
  ev({ id: 'parang-under-the-lanterns', performer: 'Los Angeles de San Miguel, DJ David868', image: '/events/parang-lanterns.webp', title: 'Parang Under the Lanterns', biz: 'Immortelle', date: on(11, 28), time: '6pm–midnight', price: 350,
    blurb: 'A holiday garden party with live parang from Los Angeles de San Miguel and DJ David868. A buffet of Trini holiday food is included. Bring your cooler; ice provided.',
    area: 'Immortelle, Juniper Terrace, Santa Cruz', region: 'POS & West', url: ISLAND('ParangUnderTheLanterns'), tags: ['parang', 'date', 'food', 'events'], terms: ['18+ only.'] }),
  ev({ id: 'taste-of-moruga-tour', image: '/events/taste-of-moruga.webp', title: 'A Taste of Moruga Tour', biz: 'A Taste of Moruga', cat: 'experiences', date: on(11, 29), action: 'Book Now',
    blurb: 'Day trip from Curepe to the Moruga Museum, Digity Mud Volcano and Moruga Bay, with transport, a cocoa dancing session, cocoa rum and cocoa tea tastings, and a First Peoples’ lunch.',
    area: 'Departs Curepe', region: 'East', url: ISLAND('A-Taste-of-Moruga-Tour'), tags: ['outdoor', 'food'] }),
  ev({ id: 'house-parang', image: '/events/house-parang.webp', title: 'House Parang', biz: 'House Parang', date: on(11, 29), time: '4–11pm',
    blurb: 'Five parang bands at the beach. Bring your own cooler.', area: 'Anchorage Beach Club, Chaguaramas', region: 'POS & West',
    url: ISLAND('Houseparang'), tags: ['parang', 'outdoor', 'events'] }),
  ev({ id: 'parang-pan-under-the-sunset', image: '/events/parang-pan-sunset.webp', title: 'Parang & Pan Under the Sunset', biz: 'QRC PTA', date: on(12, 5), time: 'Boards 3pm · Sails 4pm', price: 350,
    blurb: 'Bring your coolers and sail into Christmas aboard the Harbour Master. Enjoy steelpan, parang, festive vibes and giveaways, including tickets to Fete Royal 2027, Iron Park and Kes the Concert. Celebrate for a cause and support our Royalians. Welcome drinks on entry and special gifts on exit.',
    area: 'Harbour Master cruise, Port of Spain', region: 'POS & West', url: ISLAND('parangandpanunderthesunset2026'), tags: ['parang', 'outdoor', 'events'], terms: ['TT$350 early bird.', 'Physical tickets also available. WhatsApp 868-778-1260.'] }),
  ev({ id: 'magdalena-tree-lighting', title: 'Christmas Tree Lighting & Craft Market', biz: 'Magdalena Grand', date: on(12, 5),
    blurb: 'The Magdalena Grand lights its Christmas tree, with a craft market. Check the listing for times.', area: 'Magdalena Grand, Tobago', region: 'Tobago',
    url: 'https://tobagobeyond.com/calendar-events-things-to-do-in-tobago', destShort: 'tobagobeyond.com', action: 'View Offer', priceLabel: 'CRAFT MARKET', tags: ['family', 'parang'] }),
  ev({ id: 'paramin-paradise-tour', image: '/events/paramin-tour.webp', title: 'Paramin Paradise Tour', biz: 'Paramin Paradise Tour', cat: 'experiences', date: on(12, 6), action: 'Book Now',
    blurb: 'Jeep tour of Paramin: the La Vigie lookout (about 2,000 ft), Colosseum Cave, and stops to buy green seasoning. Coconut bake with saltfish or choka and cocoa tea included.',
    area: 'Paramin', region: 'POS & West', url: ISLAND('ParaminParadiseTour'), tags: ['outdoor', 'food'] }),
  ev({ id: 'midnight-robber-live', performer: 'Midnight Robber', image: '/events/midnight-robber.webp', title: 'Midnight Robber Live', biz: 'Midnight Robber', date: on(12, 6), time: '7–10pm', price: 100,
    blurb: 'A live band concert at Alice Yard.', area: 'Alice Yard, Belmont', region: 'POS & West', url: ISLAND('Midnight-Robber-Live'), tags: ['date', 'events', 'budget'], terms: ['Advance tickets only.'] }),
  ev({ id: 'de-pan-man-parang', image: '/events/de-pan-man.webp', title: 'De Pan Man Parang', biz: 'De Pan Man', date: on(12, 11), time: '7pm', price: 250, priceLabel: 'FROM TT$250',
    blurb: 'Live parang bands and special guests. Food and drinks sold separately.', area: 'The Royal Hotel, San Fernando', region: 'South',
    url: ISLAND('PanManParang'), tags: ['parang', 'events'], terms: ['TT$250 early bird, TT$300 general.'] }),
  ev({ id: 'parang-on-d-hills', image: '/events/parang-on-d-hills.webp', imageRatio: '3 / 2', title: 'Parang on D Hills', biz: 'Parang on D Hills', date: on(12, 12), time: 'From 7pm', price: 0,
    blurb: 'Ten parang bands up in the Paramin hills. Free to attend.', area: 'John Mader Grounds, Paramin', region: 'POS & West',
    url: 'https://www.cnc3.co.tt/blue-waters-rescues-parang-on-d-hills/', destShort: 'cnc3.co.tt', action: 'View Offer', tags: ['parang', 'family', 'events'] }),
  ev({ id: 'gasparee-caves-monos-tour', image: '/events/gasparee-caves.webp', title: 'Gasparee Caves & Monos Island Tour', biz: 'Gasparee Caves Tour', cat: 'experiences', date: on(12, 12), action: 'Book Now',
    blurb: 'A guided hike on Gaspar Grande, an underground tour of the caves, and a swim at Biscayne Bay. Boat, guides and entrance fees included.',
    area: 'Departs Alcan Bay, Chaguaramas', region: 'POS & West', url: ISLAND('Gasparee-Caves-Monos-Island-Tour'), tags: ['outdoor', 'family'] }),
  ev({ id: 'black-cake-sorrel-3', performer: 'Trinidad All Stars', image: '/events/black-cake-sorrel.webp', title: 'Black Cake & Sorrel III', biz: 'TASSO', date: on(12, 18), price: 175,
    blurb: 'A Christmas night of pan, parang, black cake and sorrel, presented by TASSO at the Trinidad All Stars panyard.',
    area: 'Trinidad All Stars Panyard, Neville Jules Junction, 46-48 Duke Street, Port of Spain', region: 'POS & West', url: ISLAND('blackcakesorrel3'),
    tags: ['parang', 'date', 'events'], terms: ['TT$175 general, or TT$300 for two.'] }),
  ev({ id: 'legend-of-santa', image: '/events/legend-of-santa.webp', title: 'The Legend of Santa', biz: 'D C Shell Theatre', date: on(12, 19), end: on(12, 20),
    blurb: 'A family Christmas show from the producers of Scrooge, Nutcracker and Snow Queen. On Saturday and Sunday.', area: 'SAPA, San Fernando', region: 'South',
    url: ISLAND('LegendofSantaSapaSat'), tags: ['family', 'parang', 'events'] }),
  ev({ id: 'panorama-2027-small-finals', image: '/events/panorama-2027.webp', title: 'Panorama 2027: Small Conventional Band Finals', biz: 'Pan Trinbago', date: on(12, 19),
    blurb: 'The small conventional steelband finals of Panorama 2027.', area: 'Grand Stand, Queen’s Park Savannah', region: 'POS & West',
    url: ISLAND('smallfinals2027'), tags: ['events'] }),
  ev({ id: 'believe-carols-candlelight', performer: 'John Thomas', image: '/events/believe.webp', title: 'Believe: Carols & Classics by Candlelight', biz: 'John Thomas', date: on(12, 20), time: '6pm', price: 250, priceLabel: 'FROM TT$250',
    blurb: 'Candlelit carols and holiday classics with John Thomas and Friends, several choirs and a live orchestra conducted by Carl-Anthony Hines.',
    area: 'Church of the Assumption, Maraval', region: 'POS & West', url: ISLAND('Believe2026'), tags: ['parang', 'family', 'date', 'events'],
    terms: ['TT$250 general admission, TT$300 special reserved.'] }),
  ev({ id: 'rhythm-brews-christmas', performer: 'Travis World, Chucky Rayban, Assassin Singh, Channel 13, DJam, DJ SAS, Deejay Matty, Sound Assassin', image: '/events/rhythm-brews.webp', title: 'Rhythm & Brews: Christmas Edition', biz: 'Bacolet Beach Club', date: on(12, 20),
    blurb: 'Daytime music, coffee and cocktails by the beach. A Latte Life event with DJs Travis World, Chucky Rayban, Assassin Singh, Channel 13, DJam, DJ SAS, Deejay Matty and Sound Assassin.', area: 'Bacolet Beach Club, Tobago', region: 'Tobago',
    url: ISLAND('RBChristmas'), tags: ['parang', 'outdoor', 'events'] }),
  ev({ id: 'monday-madness-parang', performer: 'Los Alumnos de San Juan', image: '/events/monday-madness.webp', title: 'Monday Madness Parang: Cantando Gloria VI', biz: 'Los Alumnos de San Juan', date: on(12, 21), time: '6:30pm–1am',
    blurb: 'Los Alumnos de San Juan celebrate their 40th anniversary with a night of parang.', area: 'Sound Forge', region: 'Islandwide',
    url: ISLAND('mondaymadnessparang2026'), tags: ['parang', 'events'] }),
  ev({ id: 'boxing-day-parang-trincity', title: 'Boxing Day Parang', biz: 'Trincity Parang', date: on(12, 26), time: '7pm–2am', price: 80,
    blurb: 'Rhythm section, live parang bands and top DJs on the Trincity grounds.', area: 'Montague Recreational Grounds, Trincity', region: 'East',
    url: ISLAND('TrincityParang2'), image: '/events/trincity-parang.webp', tags: ['parang', 'events'], terms: ['TT$80 in advance, TT$100 at the door.'] }),
  ev({ id: 'soca-and-sorrel', title: 'Soca & Sorrel', biz: 'Paparazzi Carnival', date: on(12, 26), time: '5pm',
    blurb: 'A Boxing Day carnival-style party with Paparazzi Carnival, Secret J’ouvert, Team Xcite and Dynasty Events.', area: 'Calabash Garden', region: 'Islandwide',
    url: ISLAND('socaandsorrel'), image: '/events/soca-sorrel.webp', tags: ['events'] }),
  ev({ id: 'jamboree-oyn-met-gala', title: 'Jamboree OYN: Met Gala', biz: 'Jamboree', date: on(12, 31), time: '9pm–4am',
    blurb: 'Old Year’s Night at the Hilton poolside, with premium drinks and cocktail bites included.', area: 'Hilton Trinidad, poolside', region: 'POS & West',
    url: ISLAND('MetGala2027'), image: '/events/jamboree-oyn.webp', tags: ['nye', 'date', 'events'] }),
  ev({ id: 'red-carpet-nye-gala', title: 'The Red Carpet Event: NYE Gala', biz: 'The Red Carpet Event', date: on(12, 31), time: '10pm',
    blurb: 'A ballroom gala with live soca, reggae and R&B, plus a Caribbean breakfast and a poolside cocktail. The Platinum package adds a hotel room for two.',
    area: 'Cascadia Hotel, St. Ann’s', region: 'POS & West', url: ISLAND('theredcarpetevent'), image: '/events/red-carpet.webp',
    tags: ['nye', 'date', 'food', 'events'], terms: ['Dress code: elegant and chic.', 'Gold All Access and Platinum All Access packages available.'] }),
  ev({ id: 'soca1st-new-years-day', title: 'Soca1st: New Year’s Day Boat Party', biz: 'Vibe CT105FM & La Flor', date: on(1, 1, 2027), time: 'Boards 3pm · Sails 4pm', price: 250,
    blurb: 'Start the year on the water. Coolers allowed, but no glass.', area: 'New Year’s Day boat cruise', region: 'Islandwide',
    url: ISLAND('SocaFirst2027'), image: '/events/soca1st.webp', tags: ['nye', 'outdoor', 'events'],
    terms: ['TT$250. Also on sale at all Cache outlets.'] }),
];


// ---------- Overseas Deals: overseas online deals worth shipping to T&T ----------
// Prices in US$, before skybox freight, duty and VAT. Checked Cyber Monday, 30 Nov 2026.
const CYBER = new Date(2026, 10, 30);
const TODAY_ONLY = new Date(2026, 10, 30);
const CYBER_END = new Date(2026, 11, 1);
const SKYBOX = 'Ship it with your skybox. Add freight, duty and VAT to the price.';
interface AbroadInput { id: string; biz: string; title: string; blurb: string; url: string; destShort: string; img: string; imageRatio?: string;
  price?: number; was?: number; priceLabel?: string; pct?: number; end: Date; ship: 'skybox' | 'direct' | 'either'; promo?: string; terms?: string[]; hot?: number; }
const shipText = { skybox: 'Skybox', direct: 'Ships to T&T', either: 'Ships to T&T or skybox' } as const;
const shipNote = {
  skybox: SKYBOX,
  direct: 'Ships straight to T&T. Duty may be charged on delivery.',
  either: 'Eligible items ship straight to T&T with shipping and import fees shown at checkout; or use your skybox.',
} as const;
const ab = (o: AbroadInput) => makeDeal({
  id: o.id, biz: o.biz, title: o.title, cat: 'abroad', blurb: o.blurb, url: o.url, destShort: o.destShort,
  price: o.price, was: o.was, priceLabel: o.priceLabel, pct: o.pct, currency: 'USD', promo: o.promo,
  region: 'Online', area: 'Online · ships from the US', address: 'Online store in the US.', getIt: shipText[o.ship], format: 'Online',
  checked: CYBER, end: o.end, hot: o.hot ?? 60, image: `/deals/abroad/${o.img}.webp`, imageRatio: o.imageRatio,
  claimSteps: [`Tap “Get Deal” to open ${o.destShort}.`, o.ship === 'direct' ? 'Order and pay on the store’s site; it ships to T&T.' : 'Check out using your skybox US address, or ship direct where offered.', 'Prices change fast, so confirm the price before you pay.'],
  terms: ['Prices in US$, before freight, duty and VAT.', shipNote[o.ship], ...(o.terms ?? []), 'Checked on Cyber Monday, 30 November 2026.'],
  live: true,
});

const ABROAD = [
  ab({ id: 'fashionnova-pjs-slippers', biz: 'Fashion Nova', title: 'PJs and slippers for US$5 each', blurb: 'Pyjamas and slippers at US$5 each, today only.', price: 5, url: 'https://www.fashionnova.com', destShort: 'fashionnova.com', img: 'fashionnova-pjs', end: TODAY_ONLY, ship: 'skybox', promo: 'Today only', hot: 66, terms: ['Check at checkout whether it ships direct to T&T.'] }),
  ab({ id: 'fashionnova-cyber-steals', biz: 'Fashion Nova', title: 'Cyber Monday steals from US$6', blurb: '50–99% off everything: US$6 sweaters and dresses, US$10 jeans and US$12 matching sets.', price: 6, priceLabel: 'FROM US$6', url: 'https://www.fashionnova.com', destShort: 'fashionnova.com', img: 'fashionnova-banner', imageRatio: '4 / 5', end: CYBER_END, ship: 'skybox', hot: 64 }),
  ab({ id: 'oldnavy-cyber-50-60', biz: 'Old Navy', title: 'Old Navy: 50–60% off everything', blurb: '50–60% off everything, including new arrivals, plus an extra 20% off when you spend US$100. Online only.', priceLabel: 'UP TO 60% OFF', pct: 60, url: 'https://oldnavy.gap.com', destShort: 'oldnavy.com', img: 'oldnavy-banner', imageRatio: '1005 / 1366', end: CYBER_END, ship: 'skybox', hot: 62 }),
  ab({ id: 'nike-cyber-extra-25', biz: 'Nike', title: 'Nike: up to 50% off, plus an extra 25% with code CYBER', blurb: 'Up to 50% off best sellers, plus an extra 25% off select styles with code CYBER. Some styles get an extra 30–40% off instead.', priceLabel: 'EXTRA 25% OFF', pct: 25, promo: 'Code CYBER', url: 'https://www.nike.com/w/cyber-monday-pqs2', destShort: 'nike.com', img: 'nike-cyber', end: CYBER_END, ship: 'skybox', hot: 68 }),
  ab({ id: 'nike-zoom-vomero-5', biz: 'Nike', title: 'Nike Zoom Vomero 5 (women’s)', blurb: 'Zoom Vomero 5 for women at US$92.97, down from US$170. Code CYBER takes an extra 25% off.', price: 92.97, was: 170, url: 'https://www.nike.com/w/cyber-monday-pqs2', destShort: 'nike.com', img: 'nike-vomero', end: CYBER_END, ship: 'skybox', hot: 67 }),
  ab({ id: 'nike-air-max-plus-cyber', biz: 'Nike', title: 'Nike Air Max Plus (men’s)', blurb: 'Air Max Plus at US$190, about US$142.50 with the extra 25% off from code CYBER.', price: 142.5, was: 190, promo: 'Code CYBER', url: 'https://www.nike.com/w/cyber-monday-air-max-plus-95xaszahvdn', destShort: 'nike.com', img: 'nike-air-max-plus', imageRatio: '4 / 5', end: CYBER_END, ship: 'skybox', hot: 69, terms: ['Price after the extra 25% off with code CYBER. Check the code applies to your colour and size at checkout.'] }),
  ab({ id: 'shein-15-off-app', biz: 'SHEIN', title: 'SHEIN Cyber Monday: up to 60% off', blurb: 'Up to 60% off, plus US$40 off orders of US$170 or more. The app also gives 15% off with no minimum.', priceLabel: 'UP TO 60% OFF', pct: 60, url: 'https://us.shein.com', destShort: 'shein.com', img: 'shein-banner', imageRatio: '1077 / 414', end: CYBER_END, ship: 'direct', hot: 66, terms: ['US$40 off needs an order of US$170 or more. T&Cs apply.', 'Ships direct by DHL with customs paid on delivery, or use your skybox.'] }),
  ab({ id: 'sephora-cyber-week-30', biz: 'Sephora', title: 'Sephora: 30% off NARS, Olaplex, Too Faced and more', blurb: '30% off Ariana Grande, Marc Jacobs Fragrances, NARS, Olaplex, Too Faced, select fragrances and Korean beauty. Today only.', priceLabel: '30% OFF', pct: 30, promo: 'Today only', url: 'https://www.sephora.com/beauty/cyber-week-deals', destShort: 'sephora.com', img: 'sephora-banner', imageRatio: '1248 / 312', end: TODAY_ONLY, ship: 'skybox', hot: 69, terms: ['Fragrance may be restricted by air, so check with your courier.'] }),
  ab({ id: 'bath-body-works-50', biz: 'Bath & Body Works', title: 'Bath & Body Works: 50% off the entire store', blurb: '50% off everything, free shipping on US$50, and a free US$40 gift set and tote with a US$40 purchase. Two days only.', priceLabel: '50% OFF', pct: 50, url: 'https://www.bathandbodyworks.com', destShort: 'bathandbodyworks.com', img: 'bbw-banner', imageRatio: '1280 / 1706', end: CYBER_END, ship: 'skybox', hot: 70, terms: ['Mists and candles may be restricted by air, so check with your courier.'] }),
  ab({ id: 'amazon-macbook-air-m5', biz: 'Amazon', title: 'Apple MacBook Air M5 (13-inch)', blurb: 'MacBook Air M5, 13-inch, at US$999, down from US$1,299.', price: 999, was: 1299, url: 'https://www.amazon.com/deals', destShort: 'amazon.com', img: 'amazon-macbook', end: CYBER_END, ship: 'either', hot: 72 }),
  ab({ id: 'amazon-apple-watch-12', biz: 'Amazon', title: 'Apple Watch Series 12', blurb: 'Apple Watch Series 12 at US$299, down from US$399.', price: 299, was: 399, url: 'https://www.amazon.com/deals', destShort: 'amazon.com', img: 'amazon-watch', end: CYBER_END, ship: 'either', hot: 66 }),
  ab({ id: 'amazon-switch-2-mario-kart', biz: 'Amazon', title: 'Nintendo Switch 2 Mario Kart World bundle', blurb: 'Switch 2 with Mario Kart World for US$499. Today only.', price: 499, promo: 'Today only', url: 'https://www.amazon.com/deals', destShort: 'amazon.com', img: 'amazon-switch', end: TODAY_ONLY, ship: 'either', hot: 71 }),
  ab({ id: 'amazon-fire-tv-stick-4k', biz: 'Amazon', title: 'Fire TV Stick 4K', blurb: 'Fire TV Stick 4K at US$19, down from US$59.', price: 19, was: 59, url: 'https://www.amazon.com/deals', destShort: 'amazon.com', img: 'amazon-firetv', end: CYBER_END, ship: 'either', hot: 65 }),
  ab({ id: 'amazon-ninja-air-fryer-pro', biz: 'Amazon', title: 'Ninja Air Fryer Pro', blurb: 'Ninja Air Fryer Pro at US$78, down from US$129.', price: 78, was: 129, url: 'https://www.amazon.com/deals', destShort: 'amazon.com', img: 'amazon-airfryer-photo', end: CYBER_END, ship: 'either', hot: 64 }),
  ab({ id: 'amazon-nespresso-vertuo-pop', biz: 'Amazon', title: 'Nespresso Vertuo Pop+ Deluxe', blurb: 'Nespresso Vertuo Pop+ Deluxe at US$98, down from US$159.', price: 98, was: 159, url: 'https://www.amazon.com/deals', destShort: 'amazon.com', img: 'amazon-nespresso', end: CYBER_END, ship: 'either', hot: 60 }),
  ab({ id: 'amazon-blink-mini-2k', biz: 'Amazon', title: 'Blink Mini 2K+ security camera', blurb: 'Blink Mini 2K+ indoor camera at US$15, down from US$39.', price: 15, was: 39, url: 'https://www.amazon.com/deals', destShort: 'amazon.com', img: 'amazon-blink', end: CYBER_END, ship: 'either', hot: 59 }),
];

/** Every live deal and event. They drop off automatically the day after they end. */
export const DEALS: Deal[] = [...DOMINOS_DEALS, ...MARIOS_DEALS, ...KNJ_DEALS, ...SACHA_DEALS, ...NEW_DEALS, ...ABROAD, ...EVENTS].filter((d) => d.daysLeft >= 0);

// ---------- Business directory ----------

export interface Business {
  name: string; cat: CatKey; about: string; area: string; website: string; websiteLabel: string; logo?: string;
}

/** Every business with at least one live deal should have an entry here. */
export const BUSINESSES: Business[] = [
  {
    name: "Mario's", cat: 'food', about: 'Pizza, burgers and oven-toasted sandwiches. Delivery and pickup from branches across Trinidad & Tobago.',
    area: 'Islandwide', website: 'https://www.mymarios.com', websiteLabel: 'mymarios.com', logo: '/deals/marios/MAR-002.webp',
  },
  {
    name: 'Beauté by KNJ', cat: 'beauty', about: 'Wigs, hair, skincare, makeup and styling tools, plus a salon. Shop in store or reserve online and collect.',
    area: 'Scarborough, Tobago', website: 'https://beautebyknj.com', websiteLabel: 'beautebyknj.com',
  },
  {
    name: 'Sacha Cosmetics', cat: 'beauty', about: 'Trinidad-born makeup brand: foundations, powders, lip colour and setting sprays.',
    area: 'Online', website: 'https://www.shopsacha.com/en/', websiteLabel: 'shopsacha.com',
  },
  {
    name: 'Courts', cat: 'shopping', about: 'Furniture, appliances and electronics, with payment plans. Stores across Trinidad & Tobago and online.',
    area: 'Islandwide', website: 'https://www.courts.com/trinidadandtobago', websiteLabel: 'courts.com',
  },
  {
    name: 'BM Electronics', cat: 'shopping', about: 'Appliances and electronics, including Maxsonic, Samsung and LG. Open Sundays 29 Nov to 20 Dec, 10am–4pm.',
    area: 'Trincity', website: 'https://www.instagram.com/bmelectronicslimited/', websiteLabel: 'Instagram',
  },
  {
    name: 'PriceSmart', cat: 'shopping', about: 'Membership warehouse club for groceries, electronics, home goods and more, in club and online.',
    area: 'Trinidad', website: 'https://www.pricesmart.com/en-tt', websiteLabel: 'pricesmart.com',
  },
  {
    name: 'Kelvin Ghany Enterprises', cat: 'shopping', about: 'Building materials, tools and hardware, with a warehouse and retail showroom.',
    area: 'Trinidad', website: 'https://www.google.com/maps/search/?api=1&query=Kelvin+Ghany+Enterprises+Ltd+Trinidad', websiteLabel: 'Google Maps',
  },
  {
    name: 'Country House', cat: 'food', about: 'Pantry staples like corned beef, sardines, pasta, milk and margarine, distributed by HADCO.',
    area: 'Supermarkets islandwide', website: 'https://www.instagram.com/hadcodistribution/', websiteLabel: 'Instagram',
  },
  {
    name: "Domino's", cat: 'food', about: 'Pizza, bread bites and sides. Delivery or carryout from stores across Trinidad & Tobago.',
    area: 'Islandwide', website: 'https://www.dominos.tt', websiteLabel: 'dominos.tt', logo: '/deals/dominos/logo.webp',
  },
];

export type CollKey = 'all' | 'weekend' | 'parang' | 'nye' | 'free' | 'date' | 'family' | 'food' | 'outdoor' | 'events' | 'budget';
export const COLLS: { k: CollKey; label: string; color: string; intro: string }[] = [
  { k: 'all', label: 'What’s On', color: SUN, intro: 'Every event and day out coming up, in date order.' },
  { k: 'weekend', label: 'This Weekend', color: TOMATO, intro: `${weekendLabel}. The best of what’s on this weekend.` },
  { k: 'parang', label: 'Parang & Christmas', color: TOMATO, intro: 'Parang nights, carols, pop-ups and Christmas shows.' },
  { k: 'nye', label: 'Old Year’s & New Year', color: LILAC, intro: 'Where to ring in 2027.' },
  { k: 'free', label: 'Free Things to Do', color: LIME, intro: 'Good days out that cost nothing.' },
  { k: 'date', label: 'Date Ideas', color: PINK, intro: 'Easy plans for two.' },
  { k: 'family', label: 'Family Activities', color: SUN, intro: 'Plans that work for every age in the car.' },
  { k: 'food', label: 'Food & Dining', color: ORANGE, intro: 'Where to eat this week, and what to order.' },
  { k: 'outdoor', label: 'Outdoor', color: SKY, intro: 'Beaches, trails and fresh air on both islands.' },
  { k: 'events', label: 'Events & Entertainment', color: LILAC, intro: 'Shows, nights out and live music.' },
  { k: 'budget', label: 'Under TT$100', color: LIME, intro: 'Big plans, small spend.' },
];

const isThing = (d: Deal) => !!d.eventDate;
/** Is this event on the coming Friday to Sunday? */
const thisWeekend = (d: Deal) => !!d.eventDate && +d.eventDate <= +WEEKEND.sun && +(d.eventEnd ?? d.eventDate) >= +WEEKEND.fri;
export const inColl = (k: CollKey, all: Deal[] = DEALS) =>
  all
    .filter((d) =>
      k === 'all' ? isThing(d)
      : k === 'weekend' ? (isThing(d) ? thisWeekend(d) : d.tags.includes('weekend'))
      : d.tags.includes(k) || (k === 'free' && d.price === 0))
    // Events by date (soonest first), everything else by popularity.
    .sort((a, b) => (a.eventDate && b.eventDate ? +a.eventDate - +b.eventDate : a.eventDate ? -1 : b.eventDate ? 1 : b.hot - a.hot));

/** Collections and categories that currently have at least one deal; empty ones are hidden. */
export const ACTIVE_COLLS = COLLS.filter((c) => inColl(c.k).length > 0);
export const ACTIVE_CATS = (Object.keys(CATS) as CatKey[]).filter((k) => DEALS.some((d) => d.cat === k));

// ---------- Filtering ----------

export interface Filters {
  q: string;
  cat: 'all' | CatKey;
  region: 'all' | Region;
  price: 'any' | 'free' | 'u50' | 'u100' | 'u200' | 'u500' | 'o200';
  kind: 'any' | Kind;
  size: 'any' | Size;
  biz: string;
  disc: 'any' | '20' | '30' | '50';
  added: 'any' | 'today' | 'week';
  ends: 'any' | '3' | '7';
  format: 'any' | 'store' | 'online';
  sort: 'popular' | 'new' | 'ending' | 'saving' | 'price' | 'priceDesc';
}

export const DEFAULT_FILTERS: Filters = { q: '', cat: 'all', region: 'all', price: 'any', kind: 'any', size: 'any', biz: 'any', disc: 'any', added: 'any', ends: 'any', format: 'any', sort: 'popular' };

/** Filters shown in the filter panel (category, search and sort live elsewhere). */
export const FILTER_KEYS = ['price', 'kind', 'size', 'format', 'biz', 'region', 'disc', 'added', 'ends'] as const;
export type FilterKey = (typeof FILTER_KEYS)[number];

const PRICE: Record<string, (d: Deal) => boolean> = {
  free: (d) => d.price === 0 && !d.currency,
  u50: (d) => !d.currency && d.price <= 50,
  u100: (d) => !d.currency && d.price <= 100,
  u200: (d) => !d.currency && d.price <= 200,
  u500: (d) => !d.currency && d.price <= 500,
  o200: (d) => !d.currency && d.price > 200,
};

/** Percent-off sales have no price, so they sort after priced deals either way. */
const priceOf = (d: Deal, missing = Infinity) => (Number.isNaN(d.price) ? missing : d.price);

const SORT: Record<Filters['sort'], (a: Deal, b: Deal) => number> = {
  popular: (a, b) => b.hot - a.hot,
  new: (a, b) => a.added - b.added,
  ending: (a, b) => a.daysLeft - b.daysLeft,
  saving: (a, b) => b.pct - a.pct,
  price: (a, b) => priceOf(a) - priceOf(b),
  priceDesc: (a, b) => priceOf(b, -1) - priceOf(a, -1),
};

/** Words a shopper might type that should match a deal. */
const searchText = (d: Deal) =>
  [d.biz, d.title, d.promo, d.blurb, d.area, d.region, d.catLabel, d.kind && KINDS[d.kind], d.size && SIZES[d.size], d.format !== 'In-store' ? 'delivery' : '', d.price === 0 ? 'free' : '']
    .join(' ').toLowerCase();

export function filterDeals(all: Deal[], f: Filters, skip?: FilterKey): Deal[] {
  let r = all;
  if (f.q) {
    const words = f.q.toLowerCase().split(/\s+/).filter(Boolean).map((w) => w.replace(/s$/, ''));
    r = r.filter((d) => { const t = searchText(d); return words.every((w) => t.includes(w)); });
  }
  if (skip !== 'kind' && f.kind !== 'any') r = r.filter((d) => d.kind === f.kind);
  if (skip !== 'size' && f.size !== 'any') r = r.filter((d) => d.size === f.size);
  if (skip !== 'biz' && f.biz !== 'any') r = r.filter((d) => d.biz === f.biz);
  if (f.cat !== 'all') r = r.filter((d) => d.cat === f.cat);
  if (skip !== 'region' && f.region !== 'all') r = r.filter((d) => (f.region === 'Online' ? d.format !== 'In-store' : d.region === f.region || d.region === 'Islandwide'));
  if (skip !== 'price' && PRICE[f.price]) r = r.filter(PRICE[f.price]);
  if (skip !== 'disc' && f.disc !== 'any') r = r.filter((d) => d.pct >= +f.disc);
  if (skip === 'added') { /* counting */ } else if (f.added === 'today') r = r.filter((d) => d.added === 0);
  else if (f.added === 'week') r = r.filter((d) => d.added <= 7);
  if (skip === 'ends') { /* counting */ } else if (f.ends === '3') r = r.filter((d) => d.daysLeft <= 3);
  else if (f.ends === '7') r = r.filter((d) => d.daysLeft <= 7);
  if (skip === 'format') { /* counting */ } else if (f.format === 'store') r = r.filter((d) => d.format !== 'Online');
  else if (f.format === 'online') r = r.filter((d) => d.format !== 'In-store');
  return [...r].sort(SORT[f.sort]);
}

export const dealUrl = (id: string) => `https://eventorytt.com/deal/${id}`;
export const whatsappShareUrl = (d: Deal) =>
  'https://wa.me/?text=' + encodeURIComponent(`${d.title} at ${d.biz}, ${d.priceLabel}. Found it on EventoryTT: ${dealUrl(d.id)}`);

// ---------- Add to calendar ----------

const ymd = (d: Date) => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
const dayAfter = (d: Date) => { const n = new Date(d); n.setDate(d.getDate() + 1); return n; };
const calDetails = (d: Deal) => [d.eventTime, d.blurb, `Tickets and details: ${d.url}`, `Found on EventoryTT: ${dealUrl(d.id)}`].filter(Boolean).join('\n\n');

/** Google Calendar "add event" link. All-day, since organisers give times as free text. */
export const googleCalUrl = (d: Deal) => {
  const p = new URLSearchParams({
    action: 'TEMPLATE', text: d.title, dates: `${ymd(d.eventDate!)}/${ymd(dayAfter(d.eventEnd ?? d.eventDate!))}`,
    details: calDetails(d), location: d.area,
  });
  return `https://calendar.google.com/calendar/render?${p}`;
};

/** An .ics file for Apple Calendar, Outlook and others. */
export const icsFile = (d: Deal) => {
  const esc = (t: string) => t.replace(/[\\;,]/g, (c) => `\\${c}`).replace(/\n/g, '\\n');
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//EventoryTT//Things to Do//EN', 'BEGIN:VEVENT',
    `UID:${d.id}@eventorytt.com`, `DTSTAMP:${ymd(TODAY)}T000000Z`,
    `DTSTART;VALUE=DATE:${ymd(d.eventDate!)}`, `DTEND;VALUE=DATE:${ymd(dayAfter(d.eventEnd ?? d.eventDate!))}`,
    `SUMMARY:${esc(d.title)}`, `LOCATION:${esc(d.area)}`, `DESCRIPTION:${esc(calDetails(d))}`, `URL:${dealUrl(d.id)}`,
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n');
};
