export const siteConfig = {
  name: "Go-Run Electric",
  businessName: "Go-Run Electric",
  siteUrl: "https://www.gorunelectric.com",
  phoneDisplay: "(530) 277-7016",
  phoneHref: "tel:5302777016",
  phoneE164: "+15302777016",
  email: "gorunelectric@gmail.com",
  emailHref: "mailto:gorunelectric@gmail.com",
  location: "Auburn, CA & Surrounding Areas",
  hoursDisplay: "24 hours, 7 days a week",
  license: "LIC #1127085",
  serviceAreas: [
    "Auburn",
    "Colfax",
    "Newcastle",
    "Grass Valley",
    "Rocklin",
    "Roseville",
    "Lincoln",
    "Loomis",
    "Penryn",
  ],
  address: {
    addressLocality: "Auburn",
    addressRegion: "CA",
    postalCode: "95603",
    addressCountry: "US",
  },
  geo: {
    latitude: 38.8966,
    longitude: -121.0769,
  },
  ogImagePath: "/og-image.jpg",
  // Add the real Google Business Profile URL when Stan provides it.
  googleBusinessProfileHref: null,
  googleReviewHref:
    "https://www.google.com/maps/place/Go-Run+Electric/@38.6827981,-121.3872317,152699m/data=!3m1!1e3!4m12!1m2!2m1!1sgo-run+electric!3m8!1s0xa5a69fee5183a999:0xf0e5de0199c457eb!8m2!3d38.8027444!4d-121.2897295!9m1!1b1!15sCg9nby1ydW4gZWxlY3RyaWOSAQtlbGVjdHJpY2lhbuABAA!16s%2Fg%2F11xgd3bz7c?entry=ttu&g_ep=EgoyMDI2MDMxMS4wIKXMDSoASAFQAw%3D%3D",
} as const;

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
