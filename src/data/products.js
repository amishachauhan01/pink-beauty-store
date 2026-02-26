// Dress images
import dress1 from "../assets/dress1.jpg";
import dress2 from "../assets/dress2.jpg";
import dress3 from "../assets/dress3.jpg";
import dress4 from "../assets/dress4.jpg";
import dress5 from "../assets/dress5.jpg";
import dress6 from "../assets/dress6.jpg";

// Top images
import top1 from "../assets/top1.jpg";
import top2 from "../assets/top2.jpg";
import top3 from "../assets/top3.jpg";
import top4 from "../assets/top4.jpg";
import top5 from "../assets/top5.jpg";
import top6 from "../assets/top6.jpg";

// Beauty images
import beauty1 from "../assets/beauty1.jpg";
import beauty2 from "../assets/beauty2.jpg";
import beauty3 from "../assets/beauty3.jpg";
import beauty4 from "../assets/beauty4.jpg";
import beauty5 from "../assets/beauty5.jpg";
import beauty6 from "../assets/beauty6.jpg";

// Clothing images
import cloth1 from "../assets/cloth1.jpg";
import cloth2 from "../assets/cloth2.jpg";
import cloth3 from "../assets/cloth3.jpg";
import cloth4 from "../assets/cloth4.jpg";
import cloth5 from "../assets/cloth5.jpg";
import cloth6 from "../assets/cloth6.jpg";

// Look images
import look1 from "../assets/look1.jpg";
import look2 from "../assets/look2.jpg";
import look3 from "../assets/look3.jpg";
import look4 from "../assets/look4.jpg";
import look5 from "../assets/look5.jpg";
import look6 from "../assets/look6.jpg";

const products = [
  // Dresses
  { id: 1, category: "dresses", name: "Floral Maxi Dress", image: dress1, price: 2499, salePrice: 1799, description: "Elegant floral maxi dress, perfect for parties and casual outings." },
  { id: 2, category: "dresses", name: "Summer Midi Dress", image: dress2, price: 2199, salePrice: 1599, description: "Lightweight summer midi dress, comfortable and stylish." },
  { id: 3, category: "dresses", name: "Bodycon Dress", image: dress3, price: 1999, salePrice: 1399, description: "Chic bodycon dress that hugs your curves beautifully." },
  { id: 4, category: "dresses", name: "Evening Party Dress", image: dress4, price: 2999, salePrice: 2199, description: "Glamorous evening dress for a sophisticated look." },
  { id: 5, category: "dresses", name: "Casual Day Dress", image: dress5, price: 1899, salePrice: 1299, description: "Relaxed casual dress for everyday wear." },
  { id: 6, category: "dresses", name: "Wrap Dress", image: dress6, price: 2299, salePrice: 1699, description: "Classic wrap dress that flatters all body types." },

  // Tops
  { id: 7, category: "tops", name: "Silk Blouse", image: top1, price: 1499, salePrice: 1099, description: "Smooth silk blouse for an elegant and classy look." },
  { id: 8, category: "tops", name: "Casual Crop Top", image: top2, price: 999, salePrice: 749, description: "Trendy crop top for casual outings and summer vibes." },
  { id: 9, category: "tops", name: "Ruffled Shirt", image: top3, price: 1299, salePrice: 999, description: "Stylish ruffled shirt with feminine detailing." },
  { id: 10, category: "tops", name: "Summer Tank", image: top4, price: 799, salePrice: 599, description: "Comfortable summer tank top, light and breathable." },
  { id: 11, category: "tops", name: "Chic Off-Shoulder", image: top5, price: 1199, salePrice: 899, description: "Off-shoulder top for a chic and flirty look." },
  { id: 12, category: "tops", name: "Formal Top", image: top6, price: 1399, salePrice: 1099, description: "Professional formal top, perfect for office wear." },

  // Beauty Products
  { id: 13, category: "beauty", name: "Hydrating Face Serum", image: beauty1, price: 899, salePrice: 699, description: "Nourishing face serum for glowing skin." },
  { id: 14, category: "beauty", name: "Matte Lipstick", image: beauty2, price: 499, salePrice: 349, description: "Long-lasting matte lipstick with rich pigmentation." },
  { id: 15, category: "beauty", name: "Vitamin C Cream", image: beauty3, price: 1099, salePrice: 849, description: "Vitamin C infused cream for radiant skin." },
  { id: 16, category: "beauty", name: "Glow Foundation", image: beauty4, price: 1299, salePrice: 999, description: "Smooth foundation for an even glowing finish." },
  { id: 17, category: "beauty", name: "Eye Shadow Palette", image: beauty5, price: 799, salePrice: 599, description: "Vibrant palette with versatile shades." },
  { id: 18, category: "beauty", name: "Hair Repair Oil", image: beauty6, price: 699, salePrice: 499, description: "Revitalizing hair oil for smooth and healthy hair." },

  // Clothing
  { id: 19, category: "clothing", name: "Casual Shirt", image: cloth1, price: 1299, salePrice: 899, description: "Comfortable casual shirt for everyday wear." },
  { id: 20, category: "clothing", name: "Denim Jeans", image: cloth2, price: 1799, salePrice: 1299, description: "Classic denim jeans with a modern fit." },
  { id: 21, category: "clothing", name: "Summer Shorts", image: cloth3, price: 999, salePrice: 749, description: "Lightweight shorts, perfect for summer." },
  { id: 22, category: "clothing", name: "Cotton T-Shirt", image: cloth4, price: 699, salePrice: 499, description: "Soft cotton T-shirt for daily comfort." },
  { id: 23, category: "clothing", name: "Formal Pants", image: cloth5, price: 1499, salePrice: 1099, description: "Smart formal pants for professional look." },
  { id: 24, category: "clothing", name: "Hoodie Sweatshirt", image: cloth6, price: 1999, salePrice: 1599, description: "Warm hoodie sweatshirt for casual comfort." },

  // Look / GetTheLook
  { id: 25, category: "look", name: "Casual Chic Outfit", image: look1, price: 2999, salePrice: 1999, description: "Complete casual chic outfit, perfect for daily wear." },
  { id: 26, category: "look", name: "Office Wear Set", image: look2, price: 3499, salePrice: 2499, description: "Professional office wear set with style." },
  { id: 27, category: "look", name: "Brunch Look Set", image: look3, price: 2799, salePrice: 1999, description: "Trendy brunch look outfit, casual yet elegant." },
  { id: 28, category: "look", name: "Evening Glam Outfit", image: look4, price: 3999, salePrice: 2999, description: "Glamorous evening outfit for parties." },
  { id: 29, category: "look", name: "Street Style Combo", image: look5, price: 2599, salePrice: 1999, description: "Fashionable street style combination set." },
  { id: 30, category: "look", name: "Party Ready Set", image: look6, price: 4299, salePrice: 3299, description: "Complete party ready outfit with accessories." },
];

export default products;
