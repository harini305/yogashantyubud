export const colourHex = {
  Army: "#596044", Black: "#20201f", Clay: "#a36f5b", "Indigo Blue": "#3f537c",
  Coffee: "#654c3e", Vanilla: "#e9dfc9", "Butter Yellow": "#d9c76e", Maroon: "#702c3a",
  "Red Cherry": "#9c3444", Sage: "#9da88b", White: "#f4f3ef", "Green AS": "#526f64",
  "Navy AS": "#303b52", Brown: "#765244", Beige: "#cbbca7", Blue: "#637a9a",
  "Sage Green": "#829279", Bata: "#a86552", "Red Berry": "#9a4c56", Red: "#a7473e",
};

const sizes = ["XS", "S", "M", "L", "XL"];

export const products = [
  {
    id: "top-ss-bamboo", name: "Top SS Bamboo", price: 35, category: "Tops",
    image: "/images/top-ss-bamboo.webp", colours: ["Army", "Black", "Clay", "Indigo Blue", "Coffee", "Vanilla"], sizes,
    description: "A supportive sports bra designed for yoga, Pilates and everyday movement, with a soft second-skin feel.",
  },
  {
    id: "short-jumpsuit-kadek-bamboo", name: "Short Jumpsuit Kadek", price: 74, category: "One-pieces",
    image: "/images/short-jumpsuit-kadek-bamboo.webp", colours: ["Black", "Butter Yellow", "Coffee", "Maroon", "Vanilla"], sizes: ["XS", "S", "M", "L"],
    description: "Soft natural bamboo fabric and a smooth, flexible fit made to move freely through every yoga pose.",
  },
  {
    id: "top-mikka-bamboo", name: "Top Mikka Bamboo", price: 35, category: "Tops",
    image: "/images/top-mikka-bamboo.webp", colours: ["Army", "Black", "Indigo Blue", "Butter Yellow", "Coffee", "Red Cherry", "Vanilla"], sizes,
    description: "A minimal bra top with easy comfort for yoga, Pilates and mindful stretching.",
  },
  {
    id: "bra-trio-bamboo", name: "Bra Trio Bamboo", price: 34, category: "Tops",
    image: "/images/bra-trio-bamboo.webp", colours: ["Army", "Black", "Clay", "Indigo Blue", "Coffee", "Red Cherry", "Sage", "Vanilla"], sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    description: "Premium bamboo fabric, balanced support and a distinctive three-strap back.",
  },
  {
    id: "legging-sinar-leo", name: "Legging Sinar Leo", price: 57, category: "Bottoms",
    image: "/images/legging-sinar-leo.webp", colours: ["Black", "Indigo Blue", "Vanilla", "Army"], sizes: ["XXS", ...sizes],
    description: "A bold leo-inspired pattern, soft stretch and a discreet inner front pocket for small essentials.",
  },
  {
    id: "tank-bra-v", name: "Tank Bra V", price: 40, category: "Tops",
    image: "/images/tank-bra-v.webp", colours: ["Black", "White", "Green AS", "Navy AS"], sizes,
    description: "An easy activewear tank with a built-in bra for comfort and support through every workout.",
  },
  {
    id: "top-ariana", name: "Top Ariana", price: 33, category: "Tops",
    image: "/images/top-ariana.webp", colours: ["Black", "Brown", "Vanilla"], sizes: ["XS", "S", "M", "L"],
    description: "A timeless bra silhouette with support, comfort and freedom of movement.",
  },
  {
    id: "top-anya-longsleve", name: "Top Anya Long Sleeve", price: 45, category: "Tops",
    image: "/images/top-anya-longsleve.webp", colours: ["Black", "Coffee", "Vanilla"], sizes: ["XS", "S", "M", "L"],
    description: "A cropped long sleeve with removable cups, light support and a streamlined fit.",
  },
  {
    id: "bra-raya-bamboo", name: "Bra Raya Bamboo", price: 30, category: "Tops",
    image: "/images/bra-raya-bamboo.webp", colours: ["Army", "Black", "Clay", "Indigo Blue", "White", "Bata", "Brown", "Coffee", "Sage"], sizes,
    description: "A soft bralette made with natural plant-based materials for everyday activity.",
  },
  {
    id: "dress-diana", name: "Dress Diana", price: 72, category: "One-pieces",
    image: "/images/dress-diana.webp", colours: ["Beige", "Black", "Blue", "Brown", "Vanilla"], sizes: ["XS", "S", "M", "L"],
    description: "A graceful one-piece design with an internal silhouette made for poised, easy wear.",
  },
  {
    id: "flarest-pant-bamboo", name: "Flarest Pant Bamboo", price: 54, category: "Bottoms",
    image: "/images/flarest-pant-bamboo.webp", colours: ["Army", "Black", "Clay", "Indigo Blue", "Red Berry", "Sage Green", "Bata", "Brown", "Coffee"], sizes,
    description: "Soft organic materials and an easy flare made for comfort with every movement.",
  },
  {
    id: "jeny-flarest-bamboo", name: "Jeny Flarest Bamboo", price: 58, category: "Bottoms",
    image: "/images/jeny-flarest-bamboo.webp", colours: ["Army", "Black", "Clay", "Indigo Blue", "Red Berry", "Sage Green", "Coffee", "Vanilla"], sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    description: "85% organic bamboo and 15% Lycra create a breathable, stretchy flare that moves with you.",
  },
];

export const heroImages = [
  "top-ss-bamboo", "short-jumpsuit-kadek-bamboo", "top-mikka-bamboo", "bra-trio-bamboo",
  "legging-sinar-leo", "top-ariana", "jeny-flarest-bamboo", "dress-diana",
].map((id) => `/images/${id}.webp`);

export const galleryImages = [
  "bra-raya-bamboo", "dress-diana", "flarest-pant-bamboo", "jeny-flarest-bamboo",
  "legging-bella", "legging-citra", "legging-hima", "legging-lusi-rib",
  "legging-rosa", "long-jumpsuit-gaury", "long-sleeve-cross-bamboo", "lulu-flares",
].map((id) => `/images/${id}.webp`);
