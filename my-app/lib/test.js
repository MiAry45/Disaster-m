const mongoose = require("mongoose");

const uri = "mongodb+srv://ganbarearyan45_db_user:AuFwPBcAwR7OzF4m@cluster0.mlqfjtv.mongodb.net/disaster?retryWrites=true&w=majority";

async function connectDB() {
  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log("✅ Mongoose Connected Successfully!");
  } catch (err) {
    console.error("❌ Mongoose Error:", err.message);
  } finally {
    await mongoose.disconnect();
  }
}

connectDB();
