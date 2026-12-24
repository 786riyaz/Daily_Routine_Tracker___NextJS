// Run with: npm run db:init
// Creates the habit_tracker database, its collections and indexes in MongoDB.
import { MongoClient } from 'mongodb';
import fs from 'fs';
function readEnv(file) {
  if (!fs.existsSync(file)) return {};
  return Object.fromEntries(
    fs
      .readFileSync(file, 'utf-8')
      .split(/\r?\n/)
      .filter((l) => l.includes('=') && !l.trim().startsWith('#'))
      .map((l) => {
        const i = l.indexOf('=');
        return [l.slice(0, i).trim(), l.slice(i + 1).trim()];
      }),
  );
}
const env = { ...readEnv('.env'), ...readEnv('.env.local'), ...process.env };
const uri = env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
const dbName = env.MONGODB_DB || 'habit_tracker';
async function main() {
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
  await client.connect();
  console.log('Connected to MongoDB');
  const db = client.db(dbName);
  const existing = new Set(
    (await db.listCollections({}, { nameOnly: true }).toArray()).map((c) => c.name),
  );
  for (const name of ['activities', 'activity_meta', 'activity_history', 'todos']) {
    if (!existing.has(name)) await db.createCollection(name);
  }
  await db.collection('activities').createIndex({ type: 1, name: 1 }, { unique: true });
  await db.collection('activity_meta').createIndex({ name: 1 }, { unique: true });
  await db
    .collection('activity_history')
    .createIndex({ date_key: 1, type: 1, name: 1 }, { unique: true });
  await db.collection('todos').createIndex({ id: 1 }, { unique: true });
  console.log('✅ Database and collections created successfully!');
  console.log(`Database: ${dbName}`);
  console.log('Collections: activities, activity_meta, activity_history, todos');
  await client.close();
}
main().catch((err) => {
  console.error('❌ Error:', err.message);
  process.exit(1);
});
