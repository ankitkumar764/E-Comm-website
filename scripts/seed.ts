process.loadEnvFile(".env.local");
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../src/models/User.ts";
import Product from "../src/models/Product.ts";

await mongoose.connect(process.env.MONGODB_URI!);

const adminEmail = "admin@nexcart.test";
const adminPassword = "Admin@123";
await User.findOneAndUpdate(
  { email: adminEmail },
  { name: "NexCart Admin", email: adminEmail, password: await bcrypt.hash(adminPassword, 12), role: "ADMIN" },
  { upsert: true, new: true, setDefaultsOnInsert: true },
);

const products = [
  { name:"Aurora Wireless Headphones", description:"Comfortable wireless headphones with rich sound and 30-hour battery.", price:2499, stock:18, category:"Electronics", subCategory:"Mobile", brand:"Aurora", images:["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800"], rating:4.6, numReviews:12 },
  { name:"Nova Smart Watch", description:"Track fitness, sleep and notifications from a bright AMOLED display.", price:3999, stock:9, category:"Electronics", subCategory:"Wearables", brand:"Nova", images:["https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800"], rating:4.4, numReviews:8 },
  { name:"Studio Mechanical Keyboard", description:"Compact mechanical keyboard with tactile switches and RGB lighting.", price:3299, stock:22, category:"Electronics", subCategory:"Accessories", brand:"Keyworks", images:["https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800"], rating:4.7, numReviews:15 },
  { name:"Urban Runner Sneakers", description:"Lightweight everyday sneakers with a cushioned sole.", price:2799, stock:30, category:"Fashion", subCategory:"Shoes", brand:"Urban", images:["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800"], rating:4.5, numReviews:20 },
  { name:"Classic Leather Backpack", description:"A durable daily backpack with a padded laptop compartment.", price:1899, stock:14, category:"Fashion", subCategory:"Bags", brand:"Classic", images:["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800"], rating:4.3, numReviews:9 },
  { name:"Ceramic Coffee Set", description:"Hand-finished ceramic cups and server for your morning ritual.", price:1299, stock:4, category:"Home", subCategory:"Kitchen", brand:"Morrow", images:["https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800"], rating:4.8, numReviews:7 },
  { name:"Minimal Desk Lamp", description:"Adjustable LED desk lamp with warm and cool light modes.", price:1599, stock:16, category:"Home", subCategory:"Decor", brand:"Morrow", images:["https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800"], rating:4.2, numReviews:6 },
  { name:"Portable Bluetooth Speaker", description:"Compact waterproof speaker for indoor and outdoor listening.", price:2199, stock:11, category:"Electronics", subCategory:"Accessories", brand:"Soundly", images:["https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800"], rating:4.5, numReviews:11 },
];

await Product.deleteMany({});
await Product.insertMany(products.map((p) => ({ ...p, isActive:true })));

console.log(`Seeded ${products.length} products`);
console.log(`Admin: ${adminEmail} / ${adminPassword}`);
await mongoose.disconnect();
