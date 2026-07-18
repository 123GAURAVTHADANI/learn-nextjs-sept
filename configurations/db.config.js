import mongoose from "mongoose";

async function dbConfig() {
  if (mongoose.connection.readyState === 1) {
    console.log("Already connected");
    return;
  }

  if (mongoose.connection.readyState === 2) {
    console.log("Connection is already in progress");
    return;
  }

  await mongoose.connect(
    "mongodb+srv://garvthad:123Gaurav@cluster0.yl7bq.mongodb.net/SeptBatch?appName=Cluster0",
  );

  console.log("Connected to MongoDB");
}

export default dbConfig;
