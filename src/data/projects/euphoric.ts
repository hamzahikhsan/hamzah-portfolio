import { image, type CaseStudyItem } from "./types";

const shot = (name: string, alt: string) => image(`work/euphoric-disorder/${name}.webp`, 1440, 900, alt);

export const euphoric: CaseStudyItem = {
  id: "euphoric-disorder",
  title: "Euphoric Disorder: Streetwear Online Store",
  seoTitle: "Euphoric Disorder Store",
  client: "Euphoric Disorder",
  role: "Frontend & E-commerce Interaction",
  duration: "2025 to 2026",
  status: "Live",
  category: "Website",
  year: "2026",
  summary:
    "An online store for a streetwear brand built around criminology themes, with a 3D product preview you can drag to rotate.",
  cover: image("projects/euphoric-disorder.png", 1440, 900, "Euphoric Disorder store home page"),
  theme: { bg: "#CCFF00", fg: "#14170F" },
  tags: ["E-commerce", "Streetwear", "3D"],
  tools: ["Next.js", "Three.js", "Lenis"],
  link: "https://www.euphoricdisorder.com/",
  linkLabel: "Visit the store",
  sections: [
    {
      kind: "text",
      title: "Introduction",
      paragraphs: [
        "Euphoric Disorder is a streetwear brand whose releases are presented as case files.",
        "The brand was founded in 2021 in Kemayoran, Central Jakarta, and sums itself up in three words: comedy, criminologist, creativity.",
        "The store uses editorial typography inspired by Swiss newspapers, a Three.js product preview, and smooth scrolling.",
      ],
    },
    {
      kind: "text",
      title: "The case file idea",
      paragraphs: [
        "Every part of the store speaks the language of an investigation. The catalogue is the Evidence Locker, products are numbered inside series, and pages are laid out like dossiers.",
        "The home page sets the tone with a line that reveals as you scroll: \"Disorder bukan cacat. Ia barang bukti\", disorder is not a defect, it is evidence.",
      ],
    },
    {
      kind: "facts",
      title: "Store at a glance",
      items: [
        { label: "Catalogue", value: "98 listings in December 2026, grouped into series, plus hoodies" },
        { label: "Sizes", value: "S to XXXL, with a size table on product pages" },
        { label: "Checkout", value: "iPaymu (virtual account, QRIS, e-wallet), with Shopee and WhatsApp as other routes" },
        { label: "Services", value: "Made to order, and custom screen printing" },
        { label: "After the order", value: "Order tracking by order code and phone number" },
      ],
    },
    {
      kind: "screens",
      title: "Key pages",
      intro: "Screens captured from the live store.",
      items: [
        { image: shot("manifesto", "Manifesto text in lime and white on a dark olive page"), title: "Home manifesto", body: "Large type that carries the brand's point of view before any product is shown." },
        { image: shot("catalog", "Catalogue filtered to series W"), title: "Catalogue", body: "Search by code, filter by colour and series, and sort the results." },
        { image: shot("product", "Product page for a #WarOnDrugs T-shirt"), title: "Product page", body: "Colour and size choice, price by size, chest measurement, model reference and add to cart." },
        { image: shot("tracking", "Order tracking form on a dark background"), title: "Order tracking", body: "An order code and the last four digits of a WhatsApp number show where the parcel is." },
        { image: shot("faq", "Questions and answers page"), title: "FAQ", body: "Pre-orders, custom printing, payment and shipping, answered in one place." },
        { image: shot("ethics", "Three ethics statements on a dark olive page"), title: "Ethics statement", body: "Where the artwork stops: three written commitments." },
      ],
    },
    {
      kind: "cards",
      title: "Stated boundaries",
      intro: ["Because the brand borrows the language of crime and substances, the store states its limits in plain words."],
      items: [
        { title: "Art and inquiry only", body: "The graphics are commentary printed on clothing, not illegal goods." },
        { title: "Zero tolerance", body: "No facilitation or trade of narcotics, in line with Indonesian law." },
        { title: "Harm reduction", body: "Public information about the risks, with the BNN 184 hotline." },
      ],
    },
  ],
};
