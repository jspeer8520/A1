const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/optik-ecommerce';

let cached = global as any;

if (!cached.mongo) {
  cached.mongo = { client: null, db: null, mock: false };
}

// Fallback mock database for when mongodb driver isn't installed
const createMockDb = () => {
  const collections: Record<string, any[]> = {
    users: [],
    stores: [],
    subscription_events: [],
  };

  return {
    collection: (name: string) => ({
      findOne: async (query: any) => collections[name]?.find((doc) => {
        for (const key in query) {
          if (doc[key] !== query[key]) return false;
        }
        return true;
      }) || null,
      find: (query: any) => ({
        toArray: async () => collections[name]?.filter((doc) => {
          for (const key in query) {
            if (doc[key] !== query[key]) return false;
          }
          return true;
        }) || [],
      }),
      insertOne: async (doc: any) => {
        const id = Math.random().toString(36).substr(2, 9);
        collections[name] = collections[name] || [];
        collections[name].push({ ...doc, _id: id });
        return { insertedId: id };
      },
    }),
  };
};

async function connectToDatabase() {
  if (cached.mongo.db) {
    return cached.mongo.db;
  }

  try {
    // Try to use real MongoDB driver
    const { MongoClient } = await import('mongodb');
    const client = new MongoClient(MONGODB_URI);
    await client.connect();
    cached.mongo.client = client;
    cached.mongo.db = client.db('optik-ecommerce');
    cached.mongo.mock = false;
    console.log('✓ Connected to MongoDB');
    return cached.mongo.db;
  } catch (error) {
    // Fallback to mock database
    console.warn('⚠ MongoDB driver not available, using mock database for development');
    cached.mongo.db = createMockDb();
    cached.mongo.mock = true;
    return cached.mongo.db;
  }
}

export default connectToDatabase;
