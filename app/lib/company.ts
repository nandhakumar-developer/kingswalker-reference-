export const company = {
  name: "Kings Walker",
  logo: "/media/emblem.webp",
  heroVideo: { src: "/Industrial_manufacturing_and_tra%E2%80%A6_82cd0294.mp4", poster: "/media/industrial-hero-poster.webp" },
  statement: "Building Business. Connecting the World.",
  description: "Kings Walker brings manufacturing, essential supply, international trade and logistics together to support businesses and build lasting commercial partnerships.",
  vision: "To build a respected business that connects essential products, commercial opportunities and dependable partnerships.",
  mission: "To support businesses through quality-focused manufacturing, reliable supply, professional trading services and coordinated logistics solutions.",
  contact: { email: "", phone: "", address: "" },
  social: [] as { label: string; url: string }[],
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

export const divisions = [
  { id: "water", short: "Water Supply", title: "Water Manufacturing & Supply", image: "/media/water.webp", alt: "Clear water bottles moving through a factory conveyor", description: "Packaged drinking water and bulk supply for commercial, institutional and distribution partners.", offerings: ["Water manufacturing", "Packaged drinking water", "Bulk water enquiries", "Commercial distribution"], cta: "Enquire About Water Supply" },
  { id: "food", short: "Fresh & Frozen Food", title: "Fresh & Frozen Food Manufacturing & Supply", image: "/media/food.webp", alt: "Fresh produce arranged in wholesale market crates", description: "Fresh and frozen food manufacturing, wholesale supply and distribution for commercial and institutional buyers.", offerings: ["Fresh food supply", "Frozen food manufacturing", "Food processing enquiries", "Wholesale distribution"], cta: "Discuss Food Supply Requirements" },
  { id: "liquor", short: "International Trade", title: "Liquor Import & Export", image: "/media/liquor.webp", alt: "Sealed beverage bottles stacked for storage during production", description: "Commercial beverage sourcing and international liquor trade enquiries for eligible businesses, subject to applicable licensing and import requirements.", offerings: ["International beverage sourcing", "Import and export enquiries", "B2B beverage distribution", "Licensed wholesale partnership enquiries"], cta: "Business Trade Enquiry" },
  { id: "logistics", short: "Logistics", title: "Logistics Services", image: "/media/port.webp", alt: "Industrial cranes unloading a container ship at a commercial port", description: "Transportation, freight and supply-chain coordination for commercial distribution and international trade enquiries.", offerings: ["Transportation coordination", "Freight and cargo enquiries", "Supply chain coordination", "Commercial distribution"], cta: "Discuss Logistics Requirements" },
] as const;

export const port = { image: "/media/port.webp", alt: divisions[3].alt };
export const warehouse = { image: "/media/warehouse.webp", alt: "Commercial warehouse with pallet racks and boxed inventory" };
export const cargo = { image: "/media/cargo.webp", alt: "Overhead view of a cargo crane and stacked shipping containers" };

export const values = [
  { title: "Integrity", text: "Set clear expectations and communicate openly throughout each business relationship." },
  { title: "Quality", text: "Start with the product, handling and supply requirements that matter to the buyer." },
  { title: "Reliability", text: "Agree on scope and commercial terms before making commitments." },
  { title: "Collaboration", text: "Work with buyers, suppliers and distribution partners to understand shared requirements." },
  { title: "Continuous Improvement", text: "Use partner feedback to improve how requirements are understood and coordinated." },
  { title: "Customer Commitment", text: "Keep each enquiry grounded in the customer’s business needs." },
];
