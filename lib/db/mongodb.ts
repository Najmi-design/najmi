import { MongoClient, type Db } from "mongodb";

declare global {
  var __cimsMongoClientPromise: Promise<MongoClient> | undefined;
}

const DB_NAME = "cims";

function getClientPromise(): Promise<MongoClient> {
  const uri = process.env.DATABASE_URL;
  if (!uri || uri.includes("USER:PASSWORD@CLUSTER")) {
    throw new Error(
      "DATABASE_URL MongoDB Atlas belum dikonfigurasi dalam .env"
    );
  }

  if (!globalThis.__cimsMongoClientPromise) {
    const client = new MongoClient(uri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 8000,
    });
    globalThis.__cimsMongoClientPromise = client.connect();
  }

  return globalThis.__cimsMongoClientPromise;
}

export async function getDb(): Promise<Db> {
  const client = await getClientPromise();
  return client.db(DB_NAME);
}
