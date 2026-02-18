import { Schema, Connection, Model } from 'mongoose';

import { AppErrorName } from '../common/constants/errors';

type Options = {
  model: string;
  field?: string;
};

export function autoIncrementPlugin(schema: Schema, options: Options) {
  const {
    model,
    field = 'id',
  } = options;

  if (!model || !field) {
    throw new Error(AppErrorName.INVALID_OPTIONS);
  }

  schema.pre('save', async function assignAutoIncrementId() {
    if (!this.isNew) return;

    const connection: Connection = (this.constructor as Model<unknown>).db;

    const { db } = connection;

    if (!db) throw new Error(AppErrorName.DATABASE_NOT_READY);

    const result = await db.collection('identitycounters').findOneAndUpdate(
      { model, field },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: 'after' },
    );

    if (!result) throw new Error(AppErrorName.AUTOINCREMENT_FAILED);

    this[field] = result.count;
  });
}
