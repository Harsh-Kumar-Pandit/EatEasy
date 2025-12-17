const mongoose = require("mongoose");
require("dotenv").config();

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoDB Connected");
    //data from mongodb fooditems
    const fetched_items = await mongoose.connection.db.collection("food_items");

    const data = await fetched_items.find({}).toArray();

    const foodCategory = await mongoose.connection.db.collection("food_categories");

    const catdata = await foodCategory.find({}).toArray();
    // console.log(data);
    global.food_items = data;
    global.food_categories = catdata;

    console.log(global.food_items);
    console.log(global.food_categories);
  } catch (error) {
    console.error("Mongo connnection error", error);
    process.exit(1);
  }
}

module.exports = {
  connectDB,
};
