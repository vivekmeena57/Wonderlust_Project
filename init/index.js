const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb+srv://vivekmeena_db_user:vk20045757@cluster0.4yw90il.mongodb.net/WonderLust";

main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  await Listing.deleteMany({});
  initData.data = initData.data.map((obj) => ({
    ...obj,
    owner: "680281f84a313facd9c699a8",
  }));
  let data = await Listing.insertMany(initData.data);
  console.log("data was initialized");
  console.log(data);
};
initDB();
