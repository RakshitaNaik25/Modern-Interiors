const mongoose = require('mongoose');

const MONGODB_URI = "mongodb+srv://moderninteriors:ModernInteriors2026@modern-interiors.mlrh3up.mongodb.net/modern_interiors_db?retryWrites=true&w=majority&appName=Modern-Interiors";

const productSchema = new mongoose.Schema({
  name: String,
  category: String,
  price: Number,
  rating: Number,
  description: String,
  longDescription: String,
  image: String,
});

const Product = mongoose.models.Product || mongoose.model('Product', productSchema);

const products = [
  { name: "Luxury Sofa", price: 60000, category: "Furniture", description: "Premium European-style luxury sofa.", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800", rating: 5, longDescription: "Premium luxury sofa perfect for Indian living rooms." },
  { name: "Modular Kitchen", price: 150000, category: "Kitchen", description: "Smart Indian-centric designs.", image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800", rating: 5, longDescription: "Smart Indian-centric designs optimized for space, heat, and heavy usage." },
  { name: "Designer Wardrobe", price: 45000, category: "Furniture", description: "Spacious architectural wardrobe.", image: "https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&q=80&w=800", rating: 5, longDescription: "Spacious architectural wardrobe." },
  { name: "Modern TV Unit", price: 25000, category: "Living Room", description: "Modern minimalist TV unit.", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800", rating: 5, longDescription: "Modern minimalist TV unit." },
  { name: "Customised Wallpaper", price: 2500, category: "Wallpaper", description: "Exclusive textures and murals.", image: "https://images.unsplash.com/photo-1615529328331-f8917597711f?auto=format&fit=crop&q=80&w=800", rating: 5, longDescription: "Exclusive textures and murals sourced globally." },
  { name: "Viento Zebra Blinds", price: 1800, category: "Blinds", description: "Greenguard certified semi-blackout blinds.", image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=800", rating: 5, longDescription: "Control natural light with elegance." },
];

async function seed() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(MONGODB_URI);
    console.log("Clearing old products...");
    await Product.deleteMany({});
    console.log("Inserting catalog...");
    await Product.insertMany(products);
    console.log("Seeded successfully!");
  } catch (error) {
    console.error(error);
  } finally {
    process.exit(0);
  }
}

seed();
