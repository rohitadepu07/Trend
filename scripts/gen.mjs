import fs from 'fs';

const categories = [
  { name: "T-Shirts", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800" },
  { name: "T-Shirts", img: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=800" },
  { name: "Shirts", img: "https://images.unsplash.com/photo-1596755094514-f87034a264c6?auto=format&fit=crop&q=80&w=800" },
  { name: "Hoodies", img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800" },
  { name: "Jackets", img: "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?auto=format&fit=crop&q=80&w=800" },
  { name: "Pants", img: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&q=80&w=800" },
  { name: "Sweaters", img: "https://images.unsplash.com/photo-1614676471928-2ed0ad1061a4?auto=format&fit=crop&q=80&w=800" },
  { name: "Shorts", img: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&q=80&w=800" },
  { name: "Accessories", img: "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?auto=format&fit=crop&q=80&w=800" },
  { name: "Footwear", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800" },
];

const categoryNames = [...new Set(categories.map(c => c.name))];
const imgs = categories.reduce((acc, c) => {
  acc[c.name] = c.img;
  return acc;
}, {});

const adjectives = ["Premium", "Essential", "Classic", "Modern", "Vintage", "Urban", "Casual", "Luxury", "Signature", "Relaxed"];
const styles = ["Slim Fit", "Oversized", "Boxy", "Tailored", "Heavyweight", "Lightweight", "Comfort", "Active", "Streetwear", "Minimalist"];

let products = [];
let idCounter = 1;

categoryNames.forEach(category => {
  const prodType = category.slice(0, -1); // e.g., T-Shirt, Pant
  
  const numProducts = Math.floor(Math.random() * 4) + 7; // Random between 7 and 10
  for (let i = 0; i < numProducts; i++) {
    const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
    const style = styles[Math.floor(Math.random() * styles.length)];
    const name = `${adj} ${style} ${prodType}`;
    
    products.push({
      id: String(idCounter++),
      name: name,
      price: Math.floor(Math.random() * 80) + 20,
      description: `A ${style.toLowerCase()} ${prodType.toLowerCase()} made with high-quality materials to give you the perfect blend of comfort and style.`,
      imageURL: imgs[category],
      category: category,
      colors: ['Black', 'White', 'Navy', 'Grey', 'Beige'].sort(() => 0.5 - Math.random()).slice(0, 3),
      sizes: category === "Footwear" ? ['7', '8', '9', '10', '11'] : ['S', 'M', 'L', 'XL'],
      stock: Math.floor(Math.random() * 50) + 5,
      reviews: Math.random() > 0.5 ? [
        {
          id: `r${Math.floor(Math.random()*1000)}`,
          userName: "Customer " + Math.floor(Math.random() * 100),
          rating: Math.floor(Math.random() * 2) + 4,
          comment: "Great quality for the price!",
          date: new Date().toISOString().split('T')[0]
        }
      ] : []
    });
  }
});

const constantsFile = 'src/constants.ts';
let code = fs.readFileSync(constantsFile, 'utf8');

// replace the PRODUCTS array safely
const splitPoint = code.indexOf('export const PRODUCTS: Product[] = [');
if (splitPoint !== -1) {
  const newCode = code.slice(0, splitPoint) + `export const PRODUCTS: Product[] = ${JSON.stringify(products, null, 2)};\n`;
  fs.writeFileSync(constantsFile, newCode);
  console.log(`Generated ${products.length} products successfully.`);
} else {
  console.log("Could not find PRODUCTS array to replace.");
}
