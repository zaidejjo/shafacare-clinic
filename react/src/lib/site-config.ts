export const SITE_URL = process.env.SITE_URL || "https://shafacare-clinic.pages.dev";

// Formspree form endpoint — set VITE_FORMSPREE_ENDPOINT in your environment
// to receive form submissions by email. Without it, only WhatsApp opens on submit.
export const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT || "";

export const site = {
  url: SITE_URL,
  name: "Shafa Care",
  fullName: "Shafa Care Clinic",
  phone: "+962782124190",
  phoneDisplay: "+962 7 8212 4190",
  whatsapp: "https://wa.me/962782124190",
  instagram: "https://www.instagram.com/shafacareclinic/",
  instagramHandle: "@shafacareclinic",
  email: "hello@shafacareclinic.com",
  mapsUrl:
    "https://l.instagram.com/?u=https%3A%2F%2Fmaps.app.goo.gl%2FGJJ3rYPeTL4gmoUy5%3Fg_st%3Dipc%26utm_source%3Dig%26utm_medium%3Dsocial%26utm_content%3Dlink_in_bio%26fbclid%3DPAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQPOTM2NjE5NzQzMzkyNDU5AAGnnk1c-tBv6KTUtmiiT_Ly8Gwu11fxJJCPWkhnQFFuePy0gE3G3ffNYuUEBew_aem_Ooo8GB8iF1B69d65r4z2XA&e=AUBcbn4zlnx961_9YSCapntWVZ8lxWWD-AyVZAcr3QZ-rA958OWrv6rD8aDX3dQg1nZx3s6Sta6QuXnJgul6Kw8YHr_Lj9lMHqB9WWPmKlxGdCMakDD3DHUOsmg4HQE",
  lat: 32.0440645,
  lng: 35.8998469,
  address: "Amman, Jordan",
  mapsEmbedUrl: "https://maps.google.com/maps?q=32.0440645,35.8998469&z=15&output=embed",
  mapsDirUrl: "https://www.google.com/maps/dir/?api=1&destination=32.0440645,35.8998469",
  ogImage: `${SITE_URL}/shafa-logo.jpg`,
  themeColor: "#6b2e2e",
};
