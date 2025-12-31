const { default: mongoose } = require("mongoose");

const connectDB = async () => {
  try {
    let res = await mongoose.connect(process.env.MONGO_URL);
    if (res) {
      console.log("Connected to MongoDB");
    }
  } catch (error) {
    console.log("error in mongo", error);
  }
};

module.exports = connectDB;
