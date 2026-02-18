import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

import { Layer, LayerSchema } from './layer.schema';

export type CanvasDocument = HydratedDocument<Canvas>;

@Schema({ timestamps: true, collection: 'canvases' })
export class Canvas {
  @Prop({ required: true, unique: true })
    id: number;

  @Prop({ required: true, default: 'Canvas' })
    name: string;

  @Prop({ required: true, default: 1080 })
    width: number;

  @Prop({ required: true, default: 1080 })
    height: number;

  @Prop({ type: [LayerSchema], default: [] })
    layers: Layer[];
}

export const CanvasSchema = SchemaFactory.createForClass(Canvas);

CanvasSchema.set('toJSON', {
  virtuals: false,
  transform: (_doc, ret) => {
    // eslint-disable-next-line @typescript-eslint/naming-convention -- Mongoose internal fields
    const { _id, __v, ...rest } = ret as unknown as {
      _id: unknown;
      __v: number;
      [key: string]: unknown;
    };
    return rest;
  },
});
