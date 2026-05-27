export interface Product {
  id: number
  name: string
  category: string
  price: number
  image: string
  alt: string
  description: string
  details: string[]
  sizes: string[]
  colors: { name: string; value: string }[]
}

export const products: Product[] = [
  {
    id: 1,
    name: "Cashmere Overcoat",
    category: "Outerwear",
    price: 1890,
    image: "/images/product-1.jpg",
    alt: "Elegant cashmere overcoat in camel color",
    description: "A masterfully tailored overcoat crafted from the finest Italian cashmere. The relaxed silhouette drapes beautifully while maintaining structure, making it the perfect layering piece for cooler months.",
    details: [
      "100% Italian cashmere",
      "Fully lined in silk",
      "Horn buttons",
      "Two front pockets",
      "Single back vent",
      "Dry clean only",
      "Made in Italy"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Camel", value: "#c4a77d" },
      { name: "Charcoal", value: "#4a4a4a" },
      { name: "Cream", value: "#f5f0e8" }
    ]
  },
  {
    id: 2,
    name: "Merino Turtleneck",
    category: "Knitwear",
    price: 420,
    image: "/images/product-2.jpg",
    alt: "Fine merino wool turtleneck sweater",
    description: "An exceptionally soft turtleneck knitted from extra-fine merino wool. The slim fit and ribbed details create a refined silhouette that works equally well alone or layered.",
    details: [
      "100% extra-fine merino wool",
      "12-gauge knit",
      "Ribbed cuffs and hem",
      "Folded turtleneck",
      "Machine washable",
      "Made in Scotland"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Cream", value: "#f5f0e8" },
      { name: "Navy", value: "#1a1a2e" },
      { name: "Stone", value: "#a69b8d" }
    ]
  },
  {
    id: 3,
    name: "Wool Blazer",
    category: "Tailoring",
    price: 980,
    image: "/images/product-3.jpg",
    alt: "Structured wool blazer in charcoal",
    description: "A contemporary take on the classic blazer, cut from refined Italian wool with a subtle texture. Half-canvassed construction ensures both comfort and longevity.",
    details: [
      "100% Italian virgin wool",
      "Half-canvassed construction",
      "Two-button closure",
      "Notched lapels",
      "Interior pockets",
      "Dry clean only",
      "Made in Italy"
    ],
    sizes: ["36", "38", "40", "42", "44", "46"],
    colors: [
      { name: "Charcoal", value: "#4a4a4a" },
      { name: "Navy", value: "#1a1a2e" },
      { name: "Tan", value: "#c4a77d" }
    ]
  },
  {
    id: 4,
    name: "Silk Blouse",
    category: "Essentials",
    price: 560,
    image: "/images/product-4.jpg",
    alt: "Flowing silk blouse in ivory",
    description: "A timeless silk blouse with a relaxed fit and subtle lustre. The fluid drape and mother-of-pearl buttons elevate everyday dressing.",
    details: [
      "100% mulberry silk",
      "Mother-of-pearl buttons",
      "French seams throughout",
      "Curved hem",
      "Dry clean recommended",
      "Made in France"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Ivory", value: "#f5f0e8" },
      { name: "Black", value: "#1a1a1a" },
      { name: "Blush", value: "#e8d5d0" }
    ]
  },
  {
    id: 5,
    name: "Cashmere Cardigan",
    category: "Knitwear",
    price: 680,
    image: "/images/product-5.jpg",
    alt: "Soft cashmere cardigan in stone",
    description: "A luxuriously soft cardigan knitted from pure Mongolian cashmere. The relaxed fit and subtle texture make it an effortless layering essential.",
    details: [
      "100% Mongolian cashmere",
      "7-gauge knit",
      "Horn buttons",
      "Ribbed trim",
      "Hand wash or dry clean",
      "Made in Italy"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Stone", value: "#a69b8d" },
      { name: "Oatmeal", value: "#d4ccc0" },
      { name: "Charcoal", value: "#4a4a4a" }
    ]
  },
  {
    id: 6,
    name: "Tailored Trousers",
    category: "Tailoring",
    price: 540,
    image: "/images/product-6.jpg",
    alt: "High-waisted tailored trousers",
    description: "Impeccably cut trousers with a high waist and straight leg. Crafted from a refined wool blend that holds its shape while remaining comfortable throughout the day.",
    details: [
      "95% wool, 5% elastane",
      "High-rise waist",
      "Straight leg",
      "Side pockets",
      "Concealed zip closure",
      "Dry clean only",
      "Made in Portugal"
    ],
    sizes: ["24", "26", "28", "30", "32", "34"],
    colors: [
      { name: "Navy", value: "#1a1a2e" },
      { name: "Black", value: "#1a1a1a" },
      { name: "Tan", value: "#c4a77d" }
    ]
  },
  {
    id: 7,
    name: "Leather Belt",
    category: "Accessories",
    price: 280,
    image: "/images/product-7.jpg",
    alt: "Handcrafted Italian leather belt",
    description: "A timeless belt handcrafted from full-grain Italian leather. The solid brass buckle develops a beautiful patina over time, making each piece unique.",
    details: [
      "Full-grain Italian leather",
      "Solid brass buckle",
      "Hand-stitched edges",
      "3cm width",
      "Made in Italy"
    ],
    sizes: ["80", "85", "90", "95", "100", "105"],
    colors: [
      { name: "Brown", value: "#8b6914" },
      { name: "Black", value: "#1a1a1a" },
      { name: "Tan", value: "#c4a77d" }
    ]
  },
  {
    id: 8,
    name: "Cotton Shirt",
    category: "Essentials",
    price: 320,
    image: "/images/product-8.jpg",
    alt: "Crisp cotton dress shirt",
    description: "A refined dress shirt crafted from premium Egyptian cotton. The crisp hand and subtle sheen make it equally suited for formal occasions and smart-casual wear.",
    details: [
      "100% Egyptian cotton",
      "Mother-of-pearl buttons",
      "Single-needle stitching",
      "Spread collar",
      "Adjustable cuffs",
      "Machine washable",
      "Made in Portugal"
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "White", value: "#ffffff" },
      { name: "Light Blue", value: "#d4e5f7" },
      { name: "Stripe", value: "#f0f0f0" }
    ]
  },
]

export function getProductById(id: number): Product | undefined {
  return products.find(p => p.id === id)
}

export function getRelatedProducts(currentId: number, category: string, limit = 4): Product[] {
  return products
    .filter(p => p.id !== currentId && p.category === category)
    .slice(0, limit)
    .concat(
      products
        .filter(p => p.id !== currentId && p.category !== category)
        .slice(0, limit)
    )
    .slice(0, limit)
}
