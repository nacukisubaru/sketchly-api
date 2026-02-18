/**
 * Seed script - создает тестовый canvas в БД
 * Запуск: npx ts-node scripts/seed.ts
 */
import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/sketchly';

async function seed() {
  const client = new MongoClient(uri);
  await client.connect();

  const db = client.db();
  
  const counter = await db.collection('identitycounters').findOneAndUpdate(
    { model: 'Canvas', field: 'id' },
    [
      {
        $set: {
          count: { $add: [{ $ifNull: ["$count", -1] }, 1] }
        }
      }
    ],
    { upsert: true, returnDocument: 'after' }
  );
  
  const canvasId = counter!.count;

  await db.collection('canvases').insertOne({
    id: canvasId,
    name: 'Canvas 1',
    width: 1080,
    height: 1080,
    layers: [
      {
        id: 'layer1',
        name: 'Background',
        order: 0,
        isHidden: false,
        isLocked: false,
        objects: [
          {
            id: 'obj1',
            type: 'text',
            x: 100,
            y: 150,
            width: 300,
            height: 100,
            rotation: 0,
            opacity: 1,
            zIndex: 1,
            path: 'unsplash/photos/2',
            style: { fontSize: 32, fontFamily: 'Arial', fill: '#000000' },
          },
        ],
      },
    ],
  });

  console.log('Created canvas with id:', canvasId);
  
  await client.close();
}

seed().catch(console.error);
