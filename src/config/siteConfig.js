export const siteConfig = {
  tenantSlug: import.meta.env.VITE_TENANT_SLUG || "agave-oak",
  name: import.meta.env.VITE_SITE_NAME || "Agave & Oak",
  phone: import.meta.env.VITE_PUBLIC_PHONE || "(661) 555-0188",
  phoneHref: `tel:${String(import.meta.env.VITE_PUBLIC_PHONE || "+16615550188").replace(/[^\d+]/g, "")}`,
  address: import.meta.env.VITE_PUBLIC_ADDRESS || "1711 18th Street, Bakersfield, CA 93301",
  mapHref: "https://www.google.com/maps/search/?api=1&query=1711%2018th%20Street%20Bakersfield%20CA%2093301",
  facebookHref: "https://www.facebook.com/search/top?q=agave%20oak%20bakersfield",
  instagramHref: "https://www.instagram.com/explore/search/keyword/?q=agave%20oak%20bakersfield",
  logo: "/images/logo/agave-and-oak-logo.svg",
  heroImage: "/images/gallery/agave-oak-hero.png",
  menuCsv: "/data/agave_and_oak_latin_american_menu.csv",
  merxusAdminUrl: import.meta.env.VITE_MERXUS_ADMIN_URL || "http://localhost:3000/restaurant/bookings",
};

export const galleryImages = [
  {
    src: "/images/gallery/agave-oak-hero.png",
    alt: "Agave and Oak warm Latin-American private event dining room",
  },
];
