import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Henna Art by Sana",
  tagline: "Khaleeji style henna in Etobicoke, with instant red, jagua and black henna, plus henna cones.",
  category: "Henna artist",
  schemaType: "BeautySalon",
  area: "Etobicoke, Toronto, ON",
  siteUrl: "https://henna-art-by-sana-ca.vercel.app",

  theme: {
    preset: "salon-chic",
    wordmark: "script",
  },

  hero: {
    eyebrow: "Henna in Etobicoke",
    headline: "Khaleeji style henna designs",
    subhead: "Henna Art by Sana is a Toronto henna artist offering Khaleeji style designs in instant red, jagua, black and organic henna, and sells henna cones. Bookings are open, as posted. Book by WhatsApp, or call 647 657 9262.",
    images: [
      { src: "/images/post-2.jpg", alt: "Instant red Khaleeji style henna on both forearms from Henna Art by Sana", width: 1080, height: 1440 },
      { src: "/images/post-1.jpg", alt: "Jagua Khaleeji style henna on a hand from Henna Art by Sana", width: 1080, height: 1431 },
      { src: "/images/post-4.jpg", alt: "A floral henna design on a forearm from Henna Art by Sana", width: 1080, height: 1440 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Khaleeji style henna designs",
    "Instant red, jagua, black and organic henna",
    "Henna cones available",
    "Bookings open, as posted",
  ],

  about: {
    title: "Welcome to Henna Art by Sana",
    body: [
      "Henna Art by Sana is a Toronto henna artist, posting as Toronto Henna Artist 3 on Instagram. Recent posts show Khaleeji style designs in instant red henna, instant black henna, jagua henna and organic henna.",
      "Bookings are open, as posted on Instagram. Phone and WhatsApp are 647 657 9262, and the posted location is 340 Dixon Rd, Toronto. Henna cones in jagua, black, maroon and red are available, per the bio.",
    ],
    image: { src: "/images/post-2.jpg", alt: "Instant red Khaleeji style henna on both forearms from Henna Art by Sana", width: 1080, height: 1440 },
  },

  menu: {
    label: "Henna",
    title: "Henna designs and cones",
    variant: "list",
    showPrices: false,
    priceNote: "Message or call for details. Prices were not listed on Instagram.",
    groups: [
      {
        title: "Henna designs",
        items: [
          { name: "Khaleeji style designs", description: "Posted on Instagram in November and October." },
          { name: "Instant red henna", description: "Posted in a November 15 reel and post." },
          { name: "Instant black henna", description: "Posted on October 30 as instant block henna with a Khaleeji style design." },
          { name: "Jagua henna", description: "Posted on November 16 and October 25." },
          { name: "Organic henna", description: "Posted on October 21." },
        ],
      },
      {
        title: "Henna cones",
        items: [
          { name: "Henna cones for sale", description: "The bio lists cones in jagua, black, maroon and red." },
        ],
      },
    ],
    footnote: "Bookings are open, as posted. Phone and WhatsApp are 647 657 9262.",
  },

  gallery: {
    title: "Recent henna",
    items: [
      { src: "/images/post-2.jpg", width: 1080, height: 1440, alt: "Instant red Khaleeji style henna on both forearms from Henna Art by Sana", caption: "Instant red henna, Khaleeji style", href: "https://www.instagram.com/p/DfwHoz0llXb/" },
      { src: "/images/post-1.jpg", width: 1080, height: 1431, alt: "Jagua Khaleeji style henna on a hand from Henna Art by Sana", caption: "Jagua henna, Khaleeji style", href: "https://www.instagram.com/p/Df0r2x-AwU2/" },
      { src: "/images/post-4.jpg", width: 1080, height: 1440, alt: "A floral henna design on a forearm from Henna Art by Sana", caption: "A henna design", href: "https://www.instagram.com/p/DffUVv2Gvl5/" },
      { src: "/images/post-5.jpg", width: 1080, height: 1440, alt: "Henna designs on both hands from Henna Art by Sana", caption: "A henna design on hands", href: "https://www.instagram.com/p/DffT-HymipZ/" },
      { src: "/images/post-6.jpg", width: 1080, height: 1440, alt: "Henna designs on both forearms and hands from Henna Art by Sana", caption: "A henna design on forearms", href: "https://www.instagram.com/p/DffTNebGhxo/" },
      { src: "/images/post-11.jpg", width: 1080, height: 1440, alt: "A dark henna design on hands from Henna Art by Sana", caption: "A dark henna design", href: "https://www.instagram.com/p/Dd0P9XHAN5F/" },
      { src: "/images/post-9.jpg", width: 480, height: 640, alt: "Organic Khaleeji style henna on hands from Henna Art by Sana", caption: "Organic henna, Khaleeji style", href: "https://www.instagram.com/p/DexnSPwAM7e/" },
      { src: "/images/post-7.jpg", width: 640, height: 640, alt: "Instant black henna with a Khaleeji style design from Henna Art by Sana", caption: "Instant black henna", href: "https://www.instagram.com/p/DfIkEFFnSU_/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "torontohennaartist3",
    embeds: ["https://www.instagram.com/p/Df0r2x-AwU2/", "https://www.instagram.com/p/DfwHoz0llXb/", "https://www.instagram.com/reel/DfwD9hKAnMG/"],
  },

  order: {
    label: "How to book",
    title: "Book henna",
    intro: "Bookings are open, as posted. Book by WhatsApp, call or text 647 657 9262, or send an Instagram message.",
    headerCtaLabel: "Book now",
    dmMessage: "Hi Henna Art by Sana! I would like to book henna.\nPreferred day and time:\nDesign style:",
    links: [
      { label: "Book on WhatsApp", href: "https://wa.me/16476579262" },
      { label: "Message on Instagram", href: "https://ig.me/m/torontohennaartist3" },
    ],
    note: "Phone and WhatsApp: 647 657 9262. Posted location: 340 Dixon Rd, Toronto.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I book?", a: "Use WhatsApp or call 647 657 9262, as posted. You can also send an Instagram message." },
    { q: "Where are you located?", a: "The Instagram bio and captions list 340 Dixon Rd, Toronto." },
    { q: "Do you sell henna cones?", a: "Yes. The bio lists cones in jagua, black, maroon and red." },
  ],

  contact: {
    title: "Contact",
    area: "Etobicoke, Toronto, ON, posted location 340 Dixon Rd",
    phone: "647 657 9262",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/torontohennaartist3/" },
      { label: "TikTok", href: "https://www.tiktok.com/@torontohennaartist3" },
    ],
  },

  seo: {
    title: "Henna Art by Sana | Khaleeji henna in Etobicoke, Toronto",
    description: "Toronto henna artist offering Khaleeji style instant red, jagua, black and organic henna, plus henna cones. Bookings open by WhatsApp or phone.",
    keywords: ["Henna Art by Sana", "Toronto henna artist", "Khaleeji henna Toronto", "Etobicoke henna"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
