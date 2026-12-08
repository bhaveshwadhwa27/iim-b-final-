import logoImg from '../assets/oh-dough/logo.png';
import cookieIcecreamCupImg from '../assets/oh-dough/cookie-icecream-cup.jpg';
import tripleChocolateImg from '../assets/oh-dough/triple-chocolate-cookies.jpg';
import chipzelCookiesImg from '../assets/oh-dough/chipzel-cookies.png';
import kalaGhodaInteriorImg from '../assets/oh-dough/kala-ghoda-interior.jpg';
import kalaGhodaStorefrontImg from '../assets/oh-dough/kala-ghoda-storefront.jpg';
import cafeSeatingNookImg from '../assets/oh-dough/cafe-seating-nook.jpg';
import cookieCounterScrollImg from '../assets/oh-dough/cookie-counter-scroll.jpg';
import warmCookieBowlImg from '../assets/oh-dough/warm-cookie-bowl.jpg';
import pistachioCupBombayImg from '../assets/oh-dough/pistachio-cup-bombay.jpg';
import gooeyCookieScoopImg from '../assets/oh-dough/gooey-cookie-scoop.jpg';
import menuCard01Img from '../assets/oh-dough/menu_01.jpg';
import menuCard02Img from '../assets/oh-dough/menu_02.jpg';
import menuCard03Img from '../assets/oh-dough/menu_03.jpg';

export const ASSETS = {
  logo: logoImg,
  cookieIcecreamCup: cookieIcecreamCupImg,
  tripleChocolate: tripleChocolateImg,
  chipzelCookies: chipzelCookiesImg,
  kalaGhodaInterior: kalaGhodaInteriorImg,
  kalaGhodaStorefront: kalaGhodaStorefrontImg,
  cafeSeatingNook: cafeSeatingNookImg,
  cookieCounterScroll: cookieCounterScrollImg,
  warmCookieBowl: warmCookieBowlImg,
  pistachioCupBombay: pistachioCupBombayImg,
  gooeyCookieScoop: gooeyCookieScoopImg,
  menuCards: [
    { src: menuCard01Img, title: 'Cookies, Eggless Cookies & Artisan Ice Cream Scoops' },
    { src: menuCard03Img, title: 'Artisan Ice Cream Flavours & 500 ml Tubs' },
    { src: menuCard02Img, title: 'Coffee, Hot Beverages, Vegan Treats & Chef Recommendations' },
  ],
};

export const BUSINESS = {
  name: 'Oh Dough',
  tagline: 'Freshly Baked Cookies, Artisan Ice Cream & Coffee',
  wallMotto: 'I got baked in Bombay',
  foundedYear: 2016,
  founder: 'Ritika Chawla',
  neighborhood: 'Kala Ghoda, Fort, Mumbai',
  address: '6, Hind Rajasthan Chambers, J.A. Allana Marg, Kala Ghoda, Fort, Mumbai 400001',
  hours: 'Tuesday to Sunday: 1:00 PM to 11:30 PM',
  hoursNote: 'Closed Mondays (confirm holiday hours on Google Maps before visiting)',
  phones: [
    { label: '+91 22 2263 1313', href: 'tel:+912222631313' },
    { label: '+91 77150 77703', href: 'tel:+917715077703' },
  ],
  rating: {
    score: '4.4',
    count: '607',
    food: '4.4',
    ambience: '4.3',
    service: '4.1',
    source: 'District by Zomato',
  },
  links: {
    googleMaps: 'https://share.google/T8VHgwXtymcMQ78IM',
    instagram: 'https://www.instagram.com/ohdoughmumbai/?hl=en',
    swiggyDelivery: 'https://www.swiggy.com/city/mumbai/oh-dough-fort-rest318713',
    swiggyDineout: 'https://www.swiggy.com/restaurants/mumbai/fort/oh-dough-318713/dineout',
    zomato: 'https://www.zomato.com/mumbai/oh-dough-fort',
    district: 'https://www.district.in/dining/mumbai/oh-dough-fort',
  },
};

export interface HeroSlide {
  id: string;
  scriptKicker: string;
  displayTitle: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  backdropImage: string;
  imageAlt: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'warm-cookie-ice-cream',
    scriptKicker: 'Warm cookie meets cold scoop',
    displayTitle: 'OH DOUGH',
    subtitle: 'Scratch-baked cookies paired with small-batch artisan ice cream in Kala Ghoda, Mumbai.',
    ctaLabel: 'Explore The Menu',
    ctaHref: '#sectionCategorias',
    image: cookieIcecreamCupImg,
    backdropImage: kalaGhodaInteriorImg,
    imageAlt: 'Oh Dough warm chocolate chip cookie paired with dark chocolate artisan ice cream in branded cup',
  },
  {
    id: 'chipzel-signature',
    scriptKicker: 'Sweet, salty & crunchy',
    displayTitle: 'CHIPZEL',
    subtitle: 'Stuffed with potato chips and dark chocolate chunks, crowned with a crisp salted pretzel.',
    ctaLabel: 'See Signature Treats',
    ctaHref: '#sectionProdutos',
    image: chipzelCookiesImg,
    backdropImage: tripleChocolateImg,
    imageAlt: 'Oh Dough signature Chipzel cookies topped with pretzels alongside dark chocolate and vanilla pods',
  },
  {
    id: 'triple-chocolate-coffee',
    scriptKicker: 'Baked fresh every batch',
    displayTitle: 'TRIPLE CHOC',
    subtitle: 'Rich dark cocoa dough loaded with molten chocolate chunks, served alongside freshly brewed coffee.',
    ctaLabel: 'Order On Swiggy',
    ctaHref: BUSINESS.links.swiggyDelivery,
    image: tripleChocolateImg,
    backdropImage: kalaGhodaStorefrontImg,
    imageAlt: 'Oh Dough freshly baked Triple Chocolate cookies on cooling rack with espresso cup',
  },
];

export const MARQUEE_ROWS: string[][] = [
  ['CHIPZEL', 'PISTACHIO BLACK TRUFFLE', 'NUTELLA RED VELVET', 'SMOKED VANILLA', 'TRIPLE CHOCOLATE', 'SALTED CARAMEL'],
  ['KALA GHODA', 'WARM COOKIES', 'ARTISAN ICE CREAM', 'FRESH COFFEE', 'EGGLESS BAKES', 'VEGAN FUDGE'],
  ['S\'MORES', 'HAZELNUT PRALINE', 'COOKIE DOUGH', 'DOUBLE CHOC ORANGE', 'BIG BAD BROWNIE', 'FORT MUMBAI'],
];

export interface MenuItemEntry {
  name: string;
  price: string;
  note?: string;
}

export interface CategoryTab {
  id: string;
  label: string;
  heading: string;
  description: string;
  image: string;
  imageAlt: string;
  dietaryNote: string;
  items: MenuItemEntry[];
}

export const CATEGORY_TABS: CategoryTab[] = [
  {
    id: 'cookies',
    label: 'Fresh Cookies',
    heading: 'Freshly Baked Cookies',
    description:
      'Thick, golden-edged cookies baked from scratch in Kala Ghoda using house-made mix-ins and marshmallows. Enjoy warm on their own or broken over a scoop of artisan ice cream.',
    image: chipzelCookiesImg,
    imageAlt: 'Oh Dough freshly baked Chipzel cookies on dark slate',
    dietaryNote: 'Menu-card base prices shown (exclude 5% GST). Dine-in & delivery platform pricing may vary.',
    items: [
      { name: 'Chocolate Chip', price: '₹115', note: 'Classic or Eggless' },
      { name: 'Oatmeal & Raisin', price: '₹115' },
      { name: 'Peanut Butter', price: '₹115' },
      { name: 'S\'mores', price: '₹140', note: 'Oats, chocolate & house marshmallow' },
      { name: 'Hazelnut Praline', price: '₹140' },
      { name: 'Triple Chocolate', price: '₹140' },
      { name: 'Chipzel', price: '₹140', note: 'Potato chips, chocolate & pretzel' },
      { name: 'Double Chocolate Orange', price: '₹140' },
    ],
  },
  {
    id: 'eggless',
    label: 'Eggless & Dough',
    heading: 'Eggless Cookies & Dough',
    description:
      'Every eggless cookie is baked with the same chewy center and rich couverture chocolate as our classics, alongside our signature edible Cookie Dough and vegan Big Bad Brownie.',
    image: tripleChocolateImg,
    imageAlt: 'Oh Dough freshly baked chocolate cookies on cooling rack',
    dietaryNote: '100% eggless selection. Menu-card base prices shown (exclude 5% GST).',
    items: [
      { name: 'Eggless Chocolate Chip', price: '₹115' },
      { name: 'Eggless Pistachio', price: '₹115' },
      { name: 'Eggless Cinnamon', price: '₹115' },
      { name: 'Eggless Triple Chocolate', price: '₹140' },
      { name: 'Eggless Red Velvet', price: '₹140' },
      { name: 'Nutella Red Velvet', price: '₹160' },
      { name: 'Salted Caramel', price: '₹160' },
      { name: 'Edible Cookie Dough', price: '₹160' },
      { name: 'Big Bad Brownie (Vegan)', price: '₹210' },
    ],
  },
  {
    id: 'ice-cream',
    label: 'Artisan Ice Cream',
    heading: 'Artisan Ice Cream',
    description:
      'Churned in small batches with zero preservatives or artificial stabilizers. All flavours are eggless except Red Velvet, and our vegan flavours are crafted with coconut milk.',
    image: cookieIcecreamCupImg,
    imageAlt: 'Oh Dough Dark Chocolate artisan ice cream with warm cookie in cup',
    dietaryNote: 'Per scoop / 500 ml tub menu-card base prices (exclude 18% GST).',
    items: [
      { name: 'Smoked Vanilla', price: '₹160 / ₹610' },
      { name: 'Dark Chocolate', price: '₹160 / ₹610' },
      { name: 'Salted Caramel', price: '₹160 / ₹610' },
      { name: 'Red Velvet (Contains Egg)', price: '₹160 / ₹610' },
      { name: 'Peanut Butter Crumble', price: '₹160 / ₹610' },
      { name: 'Nutella Cookies & Cream', price: '₹160 / ₹610' },
      { name: 'Chocolate Fudge Vegan', price: '₹180 / ₹690', note: 'Coconut milk base' },
      { name: 'Coffee Vegan', price: '₹180 / ₹690', note: 'Coconut milk base' },
      { name: 'Pistachio Black Truffle', price: '₹180 / ₹690' },
      { name: 'Caramelised White Chocolate (Tub)', price: '₹690', note: '500 ml tub' },
    ],
  },
  {
    id: 'coffee',
    label: 'Coffee & Shakes',
    heading: 'Coffee & Hot Beverages',
    description:
      'Freshly pulled espresso, iced coffee, rich hot chocolate, and thick cookie-blended shakes designed to cut through warm, gooey bakes on slow Kala Ghoda afternoons.',
    image: cafeSeatingNookImg,
    imageAlt: 'Oh Dough Kala Ghoda cafe interior marble tables and arched mirror',
    dietaryNote: 'Menu-card base prices shown (exclude applicable GST).',
    items: [
      { name: 'Espresso', price: '₹90' },
      { name: 'Americano', price: '₹100' },
      { name: 'Cappuccino', price: '₹110' },
      { name: 'Cafe Latte', price: '₹110' },
      { name: 'Iced Coffee', price: '₹140' },
      { name: 'Nutella Iced Coffee', price: '₹160' },
      { name: 'Chocolate Milkshake', price: '₹160' },
      { name: 'Hot Chocolate', price: '₹190' },
      { name: 'Chocochip Cookie Shake', price: '₹260' },
      { name: 'Masala Chai / Green Tea / Black Tea', price: '₹100' },
    ],
  },
];

export interface FeaturedProduct {
  id: string;
  name: string;
  category: 'cookies' | 'ice-cream' | 'pairings';
  categoryLabel: string;
  price: string;
  description: string;
  pairingTip: string;
  image: string;
  imageAlt: string;
  dietary: string;
}

export const FEATURED_PRODUCTS: FeaturedProduct[] = [
  {
    id: 'choc-chip-dark-choc',
    name: 'Chocolate Chip + Dark Chocolate',
    category: 'pairings',
    categoryLabel: 'Chef Recommendation',
    price: 'Cookie ₹115 + Scoop ₹160',
    description:
      'Our most-ordered Kala Ghoda pairing: a warm, breakable Chocolate Chip cookie tucked into rich Dark Chocolate artisan ice cream.',
    pairingTip: 'Ask for eggless Chocolate Chip or swap in vegan Dark Chocolate Fudge.',
    image: cookieIcecreamCupImg,
    imageAlt: 'Warm Chocolate Chip cookie served with Dark Chocolate ice cream in Oh Dough cup',
    dietary: 'Eggless option available',
  },
  {
    id: 'chipzel',
    name: 'Chipzel Cookie',
    category: 'cookies',
    categoryLabel: 'Signature Cookie',
    price: '₹140',
    description:
      'Crunchy potato chips and dark chocolate chunks folded into buttery cookie dough, finished with a crisp salted pretzel on top.',
    pairingTip: 'Pairs brilliantly with Smoked Vanilla or Salted Caramel ice cream.',
    image: chipzelCookiesImg,
    imageAlt: 'Oh Dough Chipzel cookies with pretzels and potato chips',
    dietary: 'Freshly baked in-house',
  },
  {
    id: 'triple-chocolate',
    name: 'Triple Chocolate Cookie',
    category: 'cookies',
    categoryLabel: 'Signature Cookie',
    price: '₹140',
    description:
      'Deep cocoa dough studded with generous chocolate chunks for a fudgy center and crisp edges. Available in classic and eggless batches.',
    pairingTip: 'Chef recommendation: pair with Nutella Cookies & Cream ice cream.',
    image: tripleChocolateImg,
    imageAlt: 'Oh Dough Triple Chocolate cookies served on marble board with espresso',
    dietary: 'Classic & Eggless available',
  },
  {
    id: 'pistachio-ice-cream',
    name: 'Pistachio Artisan Ice Cream',
    category: 'ice-cream',
    categoryLabel: 'Artisan Ice Cream',
    price: '₹180 / scoop',
    description:
      'Nutty, velvety small-batch pistachio ice cream made without artificial stabilizers, including our signature Pistachio Black Truffle and seasonal Pistachio Biscotti.',
    pairingTip: 'Enjoy solo in a cup or pair with warm Eggless Pistachio or Chocolate Chip cookie.',
    image: pistachioCupBombayImg,
    imageAlt: 'Oh Dough Pistachio artisan ice cream cup in front of baked in Bombay wall',
    dietary: 'Eggless · Zero preservatives',
  },
  {
    id: 'warm-cookie-bowl',
    name: 'Warm Cookie Sundae Bowl',
    category: 'pairings',
    categoryLabel: 'Cafe Favourite',
    price: 'From ₹275',
    description:
      'Your choice of freshly warmed Oh Dough cookie broken into chunky pieces around a cold scoop of handcrafted artisan ice cream.',
    pairingTip: 'Try Hazelnut Praline Cookie + Salted Caramel or Red Velvet Nutella + Salted Caramel.',
    image: warmCookieBowlImg,
    imageAlt: 'Warm broken chocolate chip cookie chunks with dark chocolate ice cream in Oh Dough bowl',
    dietary: 'Custom cookie + scoop build',
  },
  {
    id: 'smores-and-praline',
    name: 'S\'mores & Hazelnut Praline',
    category: 'cookies',
    categoryLabel: 'From Scratch',
    price: '₹140',
    description:
      'Toasty oats, chocolate, and house-made marshmallows in our S\'mores cookie, alongside roasted Hazelnut Praline baked fresh every afternoon.',
    pairingTip: 'Warm S\'mores pairs naturally with a freshly pulled Americano or Cafe Latte.',
    image: gooeyCookieScoopImg,
    imageAlt: 'Warm gooey Oh Dough chocolate chunk cookie paired with dark chocolate scoop',
    dietary: 'House-made marshmallows',
  },
  {
    id: 'artisan-tubs',
    name: '500 ml Take-Home Tubs',
    category: 'ice-cream',
    categoryLabel: 'Takeaway & Delivery',
    price: '₹610 – ₹690',
    description:
      'Bring Kala Ghoda home with half-litre tubs of Smoked Vanilla, Salted Caramel, Dark Chocolate, Banana Nutella, and vegan coconut-milk scoops.',
    pairingTip: 'Order with a box of warm cookies on Swiggy or Zomato for dessert night.',
    image: cookieCounterScrollImg,
    imageAlt: 'Oh Dough Kala Ghoda cookie display case and handwritten artisan ice cream scroll',
    dietary: 'Vegan & Eggless flavours',
  },
  {
    id: 'coffee-cookie-ritual',
    name: 'Kala Ghoda Coffee & Bakes',
    category: 'pairings',
    categoryLabel: 'Coffee & Shakes',
    price: '₹90 – ₹260',
    description:
      'Espresso, Cappuccino, Cafe Latte, Nutella Iced Coffee, Hot Chocolate, and our thick Chocochip Cookie Shake served at our Allana Marg counter.',
    pairingTip: 'Pair an Espresso or Cappuccino with Double Chocolate Orange or Oatmeal & Raisin.',
    image: kalaGhodaInteriorImg,
    imageAlt: 'Oh Dough Kala Ghoda bakery interior with cookie display counter and red cookie tins',
    dietary: 'Freshly brewed to order',
  },
];

export interface VerifiedReview {
  id: string;
  author: string;
  rating: string;
  quote: string;
  source: string;
}

// Authentic customer reviews sourced directly from Oh Dough's verified District/Zomato listing (emojis removed per design spec)
export const VERIFIED_REVIEWS: VerifiedReview[] = [
  {
    id: 'ramsha',
    author: 'Ramsha Tausalkar',
    rating: '5.0 / 5',
    quote:
      'I got the Dark Chocolate Ice Cream with Choco Chip cookie. The ice cream is perfect in texture, taste, and balance of flavours. And the cookie is warm, perfectly breakable, and goes very well together.',
    source: 'District by Zomato',
  },
  {
    id: 'surabhi',
    author: 'Surabhi Shirish Sawant',
    rating: '4.0 / 5',
    quote:
      'One of my favourite places for ice cream and definitely one of the best places for cookies. My absolute favourite is their Chocochip Cookie, and my go-to scoop is Pistachio Biscotti.',
    source: 'District by Zomato',
  },
  {
    id: 'paras',
    author: 'Paras Pasad',
    rating: '5.0 / 5',
    quote:
      'Oh Dough is a small dessert spot, but do not let the size fool you. It is almost always buzzing with people and for good reason. Their cookies and ice creams are unique and delightful, with vegan dark chocolate available.',
    source: 'District by Zomato',
  },
];

export interface GalleryPhoto {
  src: string;
  caption: string;
  alt: string;
}

export const GALLERY_SLIDES: GalleryPhoto[][] = [
  [
    {
      src: cookieIcecreamCupImg,
      caption: 'Dark Chocolate Artisan Ice Cream + Warm Chocolate Chip Cookie',
      alt: 'Dark Chocolate ice cream scoop paired with warm cookie in Oh Dough cup',
    },
    {
      src: pistachioCupBombayImg,
      caption: 'Pistachio scoop under our "I got baked in Bombay" wall',
      alt: 'Pistachio ice cream cup in front of baked in Bombay wall script at Oh Dough',
    },
    {
      src: kalaGhodaStorefrontImg,
      caption: 'Our Kala Ghoda storefront at Hind Rajasthan Chambers, Fort',
      alt: 'Exterior storefront of Oh Dough in Kala Ghoda Mumbai with red bench',
    },
    {
      src: warmCookieBowlImg,
      caption: 'Freshly warmed chocolate chip cookie chunks & dark chocolate scoop',
      alt: 'Customer bowl of warm chocolate chip cookie and dark chocolate ice cream',
    },
  ],
  [
    {
      src: kalaGhodaInteriorImg,
      caption: 'Inside Oh Dough Kala Ghoda: vintage cookie counter & red-striped tins',
      alt: 'Interior of Oh Dough bakery in Kala Ghoda Mumbai',
    },
    {
      src: tripleChocolateImg,
      caption: 'Triple Chocolate Cookies straight off the rack with espresso',
      alt: 'Triple Chocolate cookies on cooling rack and marble board with coffee',
    },
    {
      src: cafeSeatingNookImg,
      caption: 'Cozy marble bistro tables and arched mirror corner in Fort',
      alt: 'Oh Dough interior seating nook with marble tables and geometric floor tiles',
    },
    {
      src: gooeyCookieScoopImg,
      caption: 'Gooey chocolate-chunk cookie folded into dark chocolate gelato',
      alt: 'Close-up of gooey warm cookie pieces with chocolate ice cream',
    },
  ],
];

export const CHEFS_RECOMMENDATIONS = [
  'Hazelnut Cookie + Salted Caramel Ice Cream',
  'Chocolate Chip Cookie + Dark Chocolate Ice Cream',
  'Red Velvet Nutella + Salted Caramel Ice Cream',
  'Triple Chocolate + Nutella Cookies & Cream',
];

export const LEGAL_DOCS = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Effective for Oh Dough Kala Ghoda Showcase Website',
    sections: [
      {
        heading: '1. Information We Collect',
        body: 'This static website for Oh Dough (Kala Ghoda, Fort, Mumbai) does not collect personal account information, payment details, or tracking cookies directly. When you click external ordering or map links (Swiggy, Zomato, District, Instagram, or Google Maps), you are directed to those third-party platforms under their respective privacy policies.',
      },
      {
        heading: '2. Direct Phone Inquiries',
        body: 'Calling Oh Dough via the listed store numbers (+91 22 2263 1313 or +91 77150 77703) connects you directly to the Kala Ghoda bakery team for store hours, availability, or takeaway questions.',
      },
      {
        heading: '3. Third-Party Platforms',
        body: 'Online food delivery, table reservations, and customer reviews are handled exclusively by Swiggy, Zomato, District, and Google. Please review each provider\'s privacy terms before placing an order.',
      },
    ],
  },
  terms: {
    title: 'Terms of Service',
    updated: 'Oh Dough, 6 Hind Rajasthan Chambers, Kala Ghoda, Fort, Mumbai',
    sections: [
      {
        heading: '1. Menu & Pricing Notice',
        body: 'Menu items and base prices displayed on this website reflect Oh Dough\'s published printed menu cards (excluding applicable GST: 5% on bakery items and 18% on artisan ice cream). Seasonal flavours, daily batch availability, dine-in rates, and delivery platform pricing on Swiggy and Zomato may change without prior notice.',
      },
      {
        heading: '2. Allergen & Dietary Information',
        body: 'While Oh Dough offers dedicated eggless cookies, eggless ice cream flavours (all except Red Velvet), and coconut-milk vegan treats, all items are prepared in a kitchen that handles dairy, gluten, peanuts, tree nuts (pistachio, hazelnut), soy, and eggs.',
      },
      {
        heading: '3. Store Hours & Orders',
        body: 'Standard store hours are Tuesday to Sunday, 1:00 PM to 11:30 PM. Online delivery radius, packaging fees, and fulfilment timelines are governed by Swiggy and Zomato.',
      },
    ],
  },
};
