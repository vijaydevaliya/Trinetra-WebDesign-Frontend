// Business details, taken from trinetratechnoworld.com on 28 Nov 2026. Confirm with the client before launch.
export const SITE = {
  name: 'Trinetra Home Automation',
  company: 'Trinetra Technoworld Pvt Ltd',
  mainSite: 'https://trinetratechnoworld.com',
  url: 'https://trinetratechnoworld.com/home-automations/',
  logo: 'https://res.cloudinary.com/didfbnxyx/image/upload/h_96,f_auto,q_auto/v1789826524/trinetra/settings/e0sx7fpzqt9iffhnjxt1.png',
  favicon: 'https://res.cloudinary.com/didfbnxyx/image/upload/v1789826525/trinetra/settings/ixeuuznylk5mfwb5vdip.png',
  phoneDisplay: '+91 91062 55483',
  phoneHref: 'tel:+919106255483',
  // Assumes the same number is on WhatsApp. Confirm before launch.
  whatsapp: '919106255483',
  email: 'support@trinetratechno.world',
  address: {
    street: 'Ground Floor, Opp. GSPC Gas Office, 150 Feet Ring Rd',
    city: 'Rajkot',
    region: 'Gujarat',
    postalCode: '360005',
    country: 'IN',
  },
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=Trinetra+Technoworld+150+Feet+Ring+Rd+Rajkot',
  instagram: 'https://www.instagram.com/trinetra_home_automation',
  facebook: 'https://www.facebook.com/Trinetrahomeautomation',
  // Same-origin in production. Override for local testing with NEXT_PUBLIC_API_BASE.
  apiBase: '',
};

export const BASE = '/home-automations';
/** Files in /public must carry the basePath when used in plain <img> tags. */
export const asset = (p: string) => `${BASE}${p}`;

export const waLink =(text: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

/** Cloudinary on-the-fly resize + WebP/AVIF. */
export const cld = (url: string, w: number, extra = '') =>
  url.includes('/upload/')
    ? url.replace('/upload/', `/upload/f_auto,q_auto,w_${w}${extra ? ',' + extra : ''}/`)
    : url;
