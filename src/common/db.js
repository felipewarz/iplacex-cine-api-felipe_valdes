import { MongoClient } from "mongodb";

const MONGO_URI =
  process.env.MONGO_URI ||
  "mongodb+srv://cineUser:Cine12345@eva-u3-express.umwz090.mongodb.net/?appName=eva-u3-express";

const DB_NAME = "cine-db";

let client;
let db;

export async function connectToMongo() {
  if (db) return db;

  client = new MongoClient(MONGO_URI);

  return client
    .connect()
    .then(() => {
      db = client.db(DB_NAME);
      console.log("✅ Conexión exitosa a MongoDB Atlas");
      return db;
    })
    .catch((err) => {
      console.error("❌ Error conectando a MongoDB Atlas:", err.message);
      throw err;
    });
}

export function getDb() {
  if (!db) throw new Error("DB no inicializada. Llama connectToMongo() primero.");
  return db;
}
