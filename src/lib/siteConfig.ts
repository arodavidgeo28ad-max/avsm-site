export const DISPLAY_ADDRESS_LINES = [
  "246, Tiruchendur Main Road, MKP Nagar,",
  "Opp. Bell Pins Mission Hospital,",
  "Palayamkottai, Tirunelveli,",
  "Tamil Nadu – 627002, India",
] as const;

export const DISPLAY_ADDRESS_SINGLE_LINE = DISPLAY_ADDRESS_LINES.join(" ");

export const STRUCTURED_ADDRESS = {
  streetAddress:
    "246, Tiruchendur Main Road, MKP Nagar, Opp. Bell Pins Mission Hospital",
  addressLocality: "Palayamkottai, Tirunelveli",
  addressRegion: "Tamil Nadu",
  postalCode: "627002",
  addressCountry: "IN",
} as const;

export const GEO_COORDINATES = {
  lat: 8.724169,
  lng: 77.748299,
} as const;

export const MAPS_SHORT_URL = "https://maps.app.goo.gl/Bzjoe1qTmhZR8EeK7";
export const MAPS_DIRECTIONS_URL = MAPS_SHORT_URL;
export const MAPS_EMBED_URL = `https://www.google.com/maps?q=${GEO_COORDINATES.lat},${GEO_COORDINATES.lng}&output=embed`;

export const SITE_CONFIG = {
  name: "AVSM Groups",
  url: "https://www.avsmgroups.com",
  telephone: "+91 93617 04416",
  email: "info@avsmgroups.com",
  address: {
    singleLine: DISPLAY_ADDRESS_SINGLE_LINE,
    lines: DISPLAY_ADDRESS_LINES,
    structured: STRUCTURED_ADDRESS,
  },
  geo: GEO_COORDINATES,
  maps: {
    shortUrl: MAPS_SHORT_URL,
    directionsUrl: MAPS_DIRECTIONS_URL,
    embedUrl: MAPS_EMBED_URL,
  },
} as const;

export const LOCAL_BUSINESS_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE_CONFIG.name,
  url: SITE_CONFIG.url,
  telephone: SITE_CONFIG.telephone,
  email: SITE_CONFIG.email,
  address: {
    "@type": "PostalAddress",
    ...STRUCTURED_ADDRESS,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: GEO_COORDINATES.lat,
    longitude: GEO_COORDINATES.lng,
  },
  hasMap: MAPS_SHORT_URL,
} as const;
