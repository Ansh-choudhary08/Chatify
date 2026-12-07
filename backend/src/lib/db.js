import mongoose from "mongoose";

export async function connectDB() {
  try {
    const mongoUri = process.env.MONGO_URI;

    if (!mongoUri) {
      throw new Error("MONGO_URI is required");
    }

    // Default to "Chatify" if MONGO_URI has no database path so it never falls back to "test".
    const hasDbName = /^mongodb(\+srv)?:\/\/[^/]+\/[^/?]+/.test(mongoUri);
    const conn = await mongoose.connect(
      mongoUri,
      hasDbName ? undefined : { dbName: process.env.MONGO_DB_NAME || "Chatify" },
    );

    console.log("MongoDB connected:", conn.connection.host, "db:", conn.connection.name);
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
    // 1 means failed, 0 means success
  }
}
