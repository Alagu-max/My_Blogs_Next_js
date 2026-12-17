import mongoose from "mongoose";

export default async function connectMongo() {
  const uri = process.env.Mongo_DB;
  if (!uri) throw new Error("Mongo_DB is missing from the environment");
  return mongoose.connect(uri);
}
