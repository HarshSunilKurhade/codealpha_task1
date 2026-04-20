const mongoose = require('mongoose');
const dotenv = require('dotenv');
const MenuItem = require('./models/MenuItem');

dotenv.config();

const DB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/campusDine';

const items = [
  // Veg Items (Starters & Main Course)
  {
    name: "Paneer Butter Masala",
    description: "Rich and creamy curry made with paneer, spices, onions, tomatoes, cashews and butter.",
    price: 180,
    type: "veg",
    category: "Main Course"
  },
  {
    name: "Veg Dum Biryani",
    description: "Aromatic basmati rice cooked with mixed vegetables, herbs, and biryani spices.",
    price: 140,
    type: "veg",
    category: "Rice & Biryani"
  },
  {
    name: "Dal Makhani",
    description: "Classic creamy lentil dish slow-cooked with butter and cream.",
    price: 120,
    type: "veg",
    category: "Main Course"
  },
  {
    name: "Tandoori Roti",
    description: "Freshly baked whole wheat flatbread from the tandoor.",
    price: 15,
    type: "veg",
    category: "Breads"
  },
  {
    name: "Butter Naan",
    description: "Soft Indian bread baked in a tandoor features a coating of butter.",
    price: 30,
    type: "veg",
    category: "Breads"
  },
  {
    name: "Veg Spring Roll",
    description: "Crispy fried rolls filled with savory mixed vegetables.",
    price: 80,
    type: "veg",
    category: "Starters"
  },
  {
    name: "Masala Dosa",
    description: "Crispy rice crepe served with potato filling, sambar and coconut chutney.",
    price: 70,
    type: "veg",
    category: "South Indian"
  },

  // Non-Veg Items
  {
    name: "Chicken Tikka Masala",
    description: "Roasted marinated chicken chunks in spiced curry sauce.",
    price: 220,
    type: "non-veg",
    category: "Main Course"
  },
  {
    name: "Chicken Dum Biryani",
    description: "Classic authentic royal biryani with succulent chicken pieces.",
    price: 180,
    type: "non-veg",
    category: "Rice & Biryani"
  },
  {
    name: "Mutton Rogan Josh",
    description: "Tender mutton cooked in rich, aromatic Kashmiri spices.",
    price: 280,
    type: "non-veg",
    category: "Main Course"
  },
  {
    name: "Chicken 65",
    description: "Spicy, deep-fried chicken dish originating from Chennai, India.",
    price: 150,
    type: "non-veg",
    category: "Starters"
  },
  {
    name: "Egg Curry",
    description: "Boiled eggs cooked in a spicy onion and tomato-based gravy.",
    price: 90,
    type: "non-veg",
    category: "Main Course"
  },

  // Chinese Items
  {
    name: "Veg Hakka Noodles",
    description: "Stir-fried noodles with crisp vegetables and soy sauce.",
    price: 110,
    type: "chinese",
    category: "Noodles"
  },
  {
    name: "Chicken Fried Rice",
    description: "Wok-tossed rice with tender chicken chunks, egg, and vegetables.",
    price: 140,
    type: "chinese",
    category: "Rice & Biryani"
  },
  {
    name: "Gobi Manchurian",
    description: "Cauliflower florets deep-fried and tossed in a sweet, tangy, and spicy sauce.",
    price: 100,
    type: "chinese",
    category: "Starters"
  },
  {
    name: "Chilli Chicken",
    description: "Juicy chicken chunks tossed in spicy chilli sauce with bell peppers.",
    price: 160,
    type: "chinese",
    category: "Starters"
  },
  {
    name: "Veg Manchurian Dry",
    description: "Fried vegetable balls tossed in dark, savory, spicy manchurian sauce.",
    price: 110,
    type: "chinese",
    category: "Starters"
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(DB_URI);
    console.log("Connected to local MongoDB");

    // Clear existing menu items and reset to provide a clean state for the new professional menu
    await MenuItem.deleteMany({});
    console.log("Cleared existing menu items and resetting DB...");

    const createdItems = await MenuItem.insertMany(items);
    console.log(`Successfully seeded ${createdItems.length} menu items!`);

    mongoose.disconnect();
    console.log("Disconnected from MongoDB.");
  } catch (error) {
    console.error("Error seeding the database:", error);
    process.exit(1);
  }
};

seedDB();
