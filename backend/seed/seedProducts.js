const dotenv = require("dotenv");
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Product = require("../models/Product");

dotenv.config();

const sampleProducts = [
  {
    name: "Canon EOS R6 Camera",
    description:
      "Full-frame mirrorless camera with 20MP sensor, 4K 60fps video recording, fast autofocus, and in-body image stabilization. Ideal for weddings, portraits, and university media projects.",
    category: "Cameras",
    pricePerDay: 4500,
    image: "/images/canon-eos-r6.jpg",
    available: true,
  },
  {
    name: "Sony Alpha A7 III",
    description:
      "Versatile 24.2MP full-frame mirrorless camera known for excellent low-light performance, long battery life, and crisp photography for events or short films.",
    category: "Cameras",
    pricePerDay: 5000,
    image: "/images/sony-a7-iii.jpg",
    available: true,
  },
  {
    name: "PlayStation 5 Console",
    description:
      "Next-generation gaming console featuring ultra-fast SSD loading, 4K gaming up to 120fps, and a DualSense wireless controller. Great for weekend gaming nights with friends.",
    category: "Gaming Consoles",
    pricePerDay: 3500,
    image: "/images/playstation-5.jpg",
    available: true,
  },
  {
    name: "Nintendo Switch OLED",
    description:
      "Portable and docked gaming console with a vibrant 7-inch OLED screen, detachable Joy-Con controllers, and wide multiplayer game support for trips or hangouts.",
    category: "Gaming Consoles",
    pricePerDay: 2200,
    image: "/images/nintendo-switch.jpg",
    available: true,
  },
  {
    name: "MacBook Pro 14-inch",
    description:
      "High-performance laptop with a sharp Liquid Retina XDR display, fast multi-core processor, and all-day battery life. Perfect for coding, video editing, and presentations.",
    category: "Laptops",
    pricePerDay: 5500,
    image: "/images/macbook-pro-14.jpg",
    available: true,
  },
  {
    name: "Dell XPS 15 Laptop",
    description:
      "Sleek Windows laptop featuring a large edge-to-edge display, strong graphics capability, and comfortable keyboard for software development, design, and exams.",
    category: "Laptops",
    pricePerDay: 4200,
    image: "/images/dell-xps-15.jpg",
    available: true,
  },
  {
    name: "Sony WH-1000XM5 Headphones",
    description:
      "Industry-leading noise-canceling wireless headphones with clear audio quality and up to 30 hours of battery life. Great for focused study sessions or travel.",
    category: "Electronics",
    pricePerDay: 1500,
    image: "/images/sony-headphones.jpg",
    available: true,
  },
  {
    name: "iPad Air 5th Gen",
    description:
      "Lightweight 10.9-inch tablet suitable for note-taking, digital illustration, reading textbooks, and giving clean client or classroom demos.",
    category: "Electronics",
    pricePerDay: 2500,
    image: "/images/ipad-air.jpg",
    available: true,
  },
  {
    name: "Epson Portable Projector",
    description:
      "Compact Full HD projector with bright output and simple HDMI connectivity. Ideal for movie nights, group workshops, and university presentations.",
    category: "Other",
    pricePerDay: 3000,
    image: "/images/portable-projector.jpg",
    available: true,
  },
  {
    name: "DJI Mini 3 Drone",
    description:
      "Lightweight foldable camera drone capable of capturing smooth 4K aerial footage with beginner-friendly flight controls and stable hovering.",
    category: "Other",
    pricePerDay: 4000,
    image: "/images/dji-mini-drone.jpg",
    available: true,
  },
];

const seedProducts = async () => {
  try {
    await connectDB();

    await Product.deleteMany({});
    const insertedProducts = await Product.insertMany(sampleProducts);

    console.log(`Successfully seeded ${insertedProducts.length} products (PKR pricing).`);
  } catch (error) {
    console.error("Failed to seed products:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

seedProducts();
