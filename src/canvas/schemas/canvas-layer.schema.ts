import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

import { CanvasObject, CanvasObjectSchema } from './canvas-object.schema';

@Schema({ _id: false })
export class Layer {
  @Prop({ required: true })
    id: string;

  @Prop({ default: 'Layer' })
    name: string;

  @Prop({ default: 0 })
    order: number;

  @Prop({ type: Boolean, default: false })
    isHidden: boolean;

  @Prop({ type: Boolean, default: false })
    isLocked: boolean;

  @Prop({ type: [CanvasObjectSchema], default: [] })
    objects: CanvasObject[];
}

export const LayerSchema = SchemaFactory.createForClass(Layer);
