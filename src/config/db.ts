import { MongoClient, Db } from 'mongodb';
import dotenv from 'dotenv';
dotenv.config();

const uri = process.env.DATABASE_URL as string;

// db client
const client = new MongoClient(uri);

let db: Db


 export const connectDB = async (): Promise<void> => {
  try {
    // ডাটাবেসের সাথে কানেক্ট হওয়া
    await client.connect();
    console.log('✅ MongoDB Connected Successfully!');

    
    const dbName = process.env.DB_NAME || 'QuickMed'; 
    db = client.db(dbName);

  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error);
    process.exit(1);
  }
};

export const getDB = (): Db => {
  if (!db) throw new Error("Database not connected!");
  return db;
};