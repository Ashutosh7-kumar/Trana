const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Category = require('../models/Category');

dotenv.config();

const seedCategories = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected...');

    // Clear existing categories
    await Category.deleteMany();
    console.log('Existing categories cleared');

    // Fetch categories from the database
    const categories = await Category.find({ status: 'active' });
    const seedCategories = categories.map((cat) => ({
      name: cat.name,
      description: cat.description,
      status: cat.status,
      image: cat.image,
    }));

    // Insert new categories
    const createdCategories = await Category.insertMany(seedCategories);
    console.log(`${createdCategories.length} categories seeded successfully`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding categories:', error);
    process.exit(1);
  }
};

seedCategories();
