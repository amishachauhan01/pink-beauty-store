const products = [
  // Dresses
  {
    category: "dresses",
    name: "Floral Maxi Dress",
    image: "/assets/dress1.jpg",
    price: 2499,
    salePrice: 1799,
    description: "Elegant floral maxi dress, perfect for parties and casual outings."
  },
  {
    category: "dresses",
    name: "Summer Midi Dress",
    image: "/assets/dress2.jpg",
    price: 2199,
    salePrice: 1599,
    description: "Lightweight summer midi dress, comfortable and stylish."
  },
  {
    category: "dresses",
    name: "Bodycon Dress",
    image: "/assets/dress3.jpg",
    price: 1999,
    salePrice: 1399,
    description: "Chic bodycon dress that hugs your curves beautifully."
  },
  {
    category: "dresses",
    name: "Evening Party Dress",
    image: "/assets/dress4.jpg",
    price: 2999,
    salePrice: 2199,
    description: "Glamorous evening dress for a sophisticated look."
  },
  {
    category: "dresses",
    name: "Casual Day Dress",
    image: "/assets/dress5.jpg",
    price: 1899,
    salePrice: 1299,
    description: "Relaxed casual dress for everyday wear."
  },
  {
    category: "dresses",
    name: "Wrap Dress",
    image: "/assets/dress6.jpg",
    price: 2299,
    salePrice: 1699,
    description: "Classic wrap dress that flatters all body types."
  },

  // Tops
  {
    category: "tops",
    name: "Silk Blouse",
    image: "/assets/top1.jpg",
    price: 1499,
    salePrice: 1099,
    description: "Smooth silk blouse for an elegant and classy look."
  },
  {
    category: "tops",
    name: "Casual Crop Top",
    image: "/assets/top2.jpg",
    price: 999,
    salePrice: 749,
    description: "Trendy crop top for casual outings and summer vibes."
  },
  {
    category: "tops",
    name: "Ruffled Shirt",
    image: "/assets/top3.jpg",
    price: 1299,
    salePrice: 999,
    description: "Stylish ruffled shirt with feminine detailing."
  },
  {
    category: "tops",
    name: "Summer Tank",
    image: "/assets/top4.jpg",
    price: 799,
    salePrice: 599,
    description: "Comfortable summer tank top, light and breathable."
  },
  {
    category: "tops",
    name: "Chic Off-Shoulder",
    image: "/assets/top5.jpg",
    price: 1199,
    salePrice: 899,
    description: "Off-shoulder top for a chic and flirty look."
  },
  {
    category: "tops",
    name: "Formal Top",
    image: "/assets/top6.jpg",
    price: 1399,
    salePrice: 1099,
    description: "Professional formal top, perfect for office wear."
  },

  // Beauty
  {
    category: "beauty",
    name: "Hydrating Face Serum",
    image: "/assets/beauty1.jpg",
    price: 899,
    salePrice: 699,
    description: "Nourishing face serum for glowing skin."
  },
  {
    category: "beauty",
    name: "Matte Lipstick",
    image: "/assets/beauty2.jpg",
    price: 499,
    salePrice: 349,
    description: "Long-lasting matte lipstick with rich pigmentation."
  },
  {
    category: "beauty",
    name: "Vitamin C Cream",
    image: "/assets/beauty3.jpg",
    price: 1099,
    salePrice: 849,
    description: "Vitamin C infused cream for radiant skin."
  },
  {
    category: "beauty",
    name: "Glow Foundation",
    image: "/assets/beauty4.jpg",
    price: 1299,
    salePrice: 999,
    description: "Smooth foundation for an even glowing finish."
  },
  {
    category: "beauty",
    name: "Eye Shadow Palette",
    image: "/assets/beauty5.jpg",
    price: 799,
    salePrice: 599,
    description: "Vibrant palette with versatile shades."
  },
  {
    category: "beauty",
    name: "Hair Repair Oil",
    image: "/assets/beauty6.jpg",
    price: 699,
    salePrice: 499,
    description: "Revitalizing hair oil for smooth and healthy hair."
  },

  // Clothing
  {
    category: "clothing",
    name: "Casual Shirt",
    image: "/assets/cloth1.jpg",
    price: 1299,
    salePrice: 899,
    description: "Comfortable casual shirt for everyday wear."
  },
  {
    category: "clothing",
    name: "Denim Jeans",
    image: "/assets/cloth2.jpg",
    price: 1799,
    salePrice: 1299,
    description: "Classic denim jeans with a modern fit."
  },
  {
    category: "clothing",
    name: "Summer Shorts",
    image: "/assets/cloth3.jpg",
    price: 999,
    salePrice: 749,
    description: "Lightweight shorts, perfect for summer."
  },
  {
    category: "clothing",
    name: "Cotton T-Shirt",
    image: "/assets/cloth4.jpg",
    price: 699,
    salePrice: 499,
    description: "Soft cotton T-shirt for daily comfort."
  },
  {
    category: "clothing",
    name: "Formal Pants",
    image: "/assets/cloth5.jpg",
    price: 1499,
    salePrice: 1099,
    description: "Smart formal pants for professional look."
  },
  {
    category: "clothing",
    name: "Hoodie Sweatshirt",
    image: "/assets/cloth6.jpg",
    price: 1999,
    salePrice: 1599,
    description: "Warm hoodie sweatshirt for casual comfort."
  },

  // Look
  {
    category: "look",
    name: "Casual Chic Outfit",
    image: "/assets/look1.jpg",
    price: 2999,
    salePrice: 1999,
    description: "Complete casual chic outfit, perfect for daily wear."
  },
  {
    category: "look",
    name: "Office Wear Set",
    image: "/assets/look2.jpg",
    price: 3499,
    salePrice: 2499,
    description: "Professional office wear set with style."
  },
  {
    category: "look",
    name: "Brunch Look Set",
    image: "/assets/look3.jpg",
    price: 2799,
    salePrice: 1999,
    description: "Trendy brunch look outfit, casual yet elegant."
  },
  {
    category: "look",
    name: "Evening Glam Outfit",
    image: "/assets/look4.jpg",
    price: 3999,
    salePrice: 2999,
    description: "Glamorous evening outfit for parties."
  },
  {
    category: "look",
    name: "Street Style Combo",
    image: "/assets/look5.jpg",
    price: 2599,
    salePrice: 1999,
    description: "Fashionable street style combination set."
  },
  {
    category: "look",
    name: "Party Ready Set",
    image: "/assets/look6.jpg",
    price: 4299,
    salePrice: 3299,
    description: "Complete party ready outfit with accessories."
  }
];

export default products;
