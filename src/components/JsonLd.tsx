import { EMAIL, INSTAGRAM_URL, PHONES } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

/** Tells search engines who Igloo Ads is, where it works and what it offers. */
const business = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": `${SITE_URL}/#business`,
  name: "Igloo Ads",
  alternateName: ["IGLOOADS", "Igloo Ads Coimbatore", "iglooads"],
  url: SITE_URL,
  logo: `${SITE_URL}/media/icon-192.png`,
  image: `${SITE_URL}/media/igloo-ads-og-1200x630.png`,
  description:
    "Coimbatore digital marketing and video production company making Instagram reels, UGC ads, brand shoots and websites for brands. Founded by Mohammed Suhail.",
  telephone: PHONES.map((p) => p.tel),
  email: EMAIL,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Coimbatore",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  areaServed: [
    { "@type": "City", name: "Coimbatore" },
    { "@type": "State", name: "Tamil Nadu" },
  ],
  founder: {
    "@type": "Person",
    name: "Mohammed Suhail",
    jobTitle: "Founder and CEO",
    sameAs: ["https://www.instagram.com/moh_suhaill/"],
  },
  sameAs: [INSTAGRAM_URL],
  knowsAbout: [
    "Instagram reels",
    "UGC ads",
    "Video production",
    "Social media marketing",
    "Influencer marketing",
    "Digital marketing",
    "Website development",
  ],
};

/** Tells Google the site's own name, so results show "Igloo Ads". */
const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "Igloo Ads",
  alternateName: ["IGLOOADS", "iglooads.in"],
  url: `${SITE_URL}/`,
  publisher: { "@id": `${SITE_URL}/#business` },
};

export default function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify([business, website]) }}
    />
  );
}
