// Global site settings. Edit this file to change contact details, navigation and footer.

export const site = {
  name: "Cerashield",
  // Set NEXT_PUBLIC_SITE_URL in Vercel once the Swedish domain is live.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.cerashield.net",
  logo: "~/3afb20fa-b237-4040-a5a1-a0ae8d46c9b5/Cerashield_logo_secondary_neg.png",
  footerLogo: "~/5dd60e4a-9894-4286-beef-215480ac5c1e/Cerashield_logo_secondary_ad_line_neg.png",
  favicon:
    "https://images.squarespace-cdn.com/content/v1/65e6ae7f14f4fa0ccc40c9dd/a3d0b48d-ff47-487a-b0a0-963cef4182c2/favicon.ico?format=100w",
  englishSite: "https://www.cerashield.net/",

  // Swedish distributor details. Fill these in and they appear at the top of the
  // contact page and in the footer. While they are empty, head office details are shown.
  sweden: {
    company: "",
    orgNumber: "",
    contactName: "Erik Vinthagen",
    address: "Ingela Gathenhielms g 7, 421 30 Göteborg",
    phone: "+46 768 60 18 44",
    email: "Specialplastning.info@gmail.com",
  },

  headOffice: {
    phone: "+34 651 84 43 31",
    email: "office@cerashield.net",
    salesEmail: "sales@cerashield.net",
  },

  social: [
    { label: "Instagram", href: "https://www.instagram.com/cerashield_ceramic_coatings/" },
    { label: "Facebook", href: "https://www.facebook.com/cerashieldceramiccoatings/" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/cerashield-ceramic-coatings-for-yachts/",
    },
  ],
};

export type NavItem = { label: string; href?: string; children?: { label: string; href: string }[] };

export const nav: NavItem[] = [
  { label: "Hem", href: "/" },
  {
    label: "Om oss",
    children: [
      { label: "CS-metoden", href: "/the-cs-way" },
      { label: "Teamet", href: "/team" },
      { label: "Karriär", href: "/careers" },
    ],
  },
  { label: "Tjänster", href: "/services" },
  { label: "Marmor och sten", href: "/marble-and-stone" },
  {
    label: "Projekt",
    children: [
      { label: "120m MY", href: "/120m-my" },
      { label: "95m MY", href: "/95m-my" },
      { label: "80m MY", href: "/80m-my" },
      { label: "74m MY", href: "/74m-my" },
      { label: "62m MY", href: "/62m-my" },
      { label: "34m MY", href: "/34m-my" },
    ],
  },
  { label: "Produkter", href: "/products" },
  {
    label: "Resurser",
    children: [
      { label: "7 frågor", href: "/7-qs" },
      { label: "Nyheter", href: "/news" },
      { label: "Kontakt", href: "/contact" },
    ],
  },
];
