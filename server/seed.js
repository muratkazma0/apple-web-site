import mongoose from "mongoose";
import dotenv from "dotenv";
import { Product } from "./models/product.model.js";

dotenv.config();

const sampleProducts = [
  {
    title: "iPhone 14 Pro",
    subtitle: "Pro. Beyond.",
    description: "Dynamic Island, 48MP Main camera, and Always-On display.",
    price: 999,
    tags: ["iPhone", "Pro", "Mobile"],
    imageFileName: "iphone14_pro_6.svg",
    isFeatured: true,
  },
  {
    title: "iPhone 14",
    subtitle: "Big and bigger.",
    description: "Vibrant Super Retina XDR display and advanced dual-camera system.",
    price: 799,
    tags: ["iPhone", "Mobile"],
    imageFileName: "iphone14_6.svg",
    isFeatured: true,
  },
  {
    title: "iPhone 13",
    subtitle: "Your new superpower.",
    description: "Superbright display in a durable design with cinematic mode.",
    price: 699,
    tags: ["iPhone", "Mobile"],
    imageFileName: "iphone13_6.svg",
    isFeatured: false,
  },
  {
    title: "iPhone SE",
    subtitle: "Serious power. Serious value.",
    description: "A15 Bionic chip, 5G speed, and long battery life in a compact size.",
    price: 429,
    tags: ["iPhone", "Mobile"],
    imageFileName: "iphone_se_6.svg",
    isFeatured: false,
  },
  {
    title: "MacBook Pro 16\"",
    subtitle: "Mind-blowing. Head-turning.",
    description: "Liquid Retina XDR display, M2 Max chip, and up to 22 hours battery life.",
    price: 2499,
    tags: ["Mac", "Laptop"],
    imageFileName: "mac5.svg",
    isFeatured: true,
  },
  {
    title: "iPad Air",
    subtitle: "Light. Bright. Full of might.",
    description: "10.9-inch Liquid Retina display with M1 chip and Touch ID.",
    price: 599,
    tags: ["iPad", "Tablet"],
    imageFileName: "ipad5.svg",
    isFeatured: true,
  },
  {
    title: "Apple Watch Ultra",
    subtitle: "Adventure awaits.",
    description: "Rugged titanium case, precision dual-frequency GPS, and up to 36 hours battery life.",
    price: 799,
    tags: ["Watch", "Wearable"],
    imageFileName: "watch_ultra.svg",
    isFeatured: true,
  },
  {
    title: "AirPods Pro (2nd Gen)",
    subtitle: "Rebuilt from the sound up.",
    description: "Up to 2x more Active Noise Cancellation and Adaptive Audio.",
    price: 249,
    tags: ["AirPods", "Audio"],
    imageFileName: "airpods_pro5.svg",
    isFeatured: true,
  },
  {
    title: "Apple TV 4K",
    subtitle: "The Apple experience. Cinematic in every sense.",
    description: "A15 Bionic chip, Dolby Vision, HDR10+, and Siri Remote.",
    price: 129,
    tags: ["TV", "Home"],
    imageFileName: "appletv_4k.svg",
    isFeatured: false,
  },
  {
    title: "HomePod mini",
    subtitle: "Room-filling sound in a compact size.",
    description: "Jam-packed with innovation, HomePod mini delivers unexpectedly big sound.",
    price: 99,
    tags: ["Audio", "Home"],
    imageFileName: "homepod_mini3.svg",
    isFeatured: false,
  },
  {
    title: "MagSafe Charger",
    subtitle: "Snap on and go.",
    description: "Makes wireless charging a snap with perfectly aligned magnets.",
    price: 39,
    tags: ["Accessories", "Charger"],
    imageFileName: "magsafe.svg",
    isFeatured: false,
  },
  {
    title: "AirTag",
    subtitle: "Lose your knack for losing things.",
    description: "Keep track of and find your items alongside friends and devices in the Find My app.",
    price: 29,
    tags: ["Accessories", "Tracking"],
    imageFileName: "airtag.svg",
    isFeatured: false,
  },
];

async function seedDatabase() {
  try {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
      throw new Error("MONGO_URI environment variable is missing!");
    }

    console.log("Connecting to MongoDB Atlas...");
    await mongoose.connect(mongoUri);
    console.log("Connected successfully.");

    console.log("Clearing existing product data...");
    await Product.deleteMany({});

    console.log("Seeding new product data...");
    const inserted = await Product.insertMany(sampleProducts);
    console.log(`Successfully seeded ${inserted.length} products!`);

    await mongoose.disconnect();
    console.log("Disconnected from MongoDB. Seed script completed.");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
}

seedDatabase();
