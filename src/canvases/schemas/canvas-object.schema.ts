import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

import { CANVAS_OBJECT_TYPES, CanvasObjectType } from '../../constants/common';

import { ObjectStyle, ObjectStyleSchema } from './object-style.schema';

export type { CanvasObjectType };

@Schema({ _id: false })
export class CanvasObject {
  @Prop({ required: true })
    id: string;

  @Prop({ required: true, enum: CANVAS_OBJECT_TYPES })
    type: CanvasObjectType;

  @Prop({ default: 0 })
    x: number;

  @Prop({ default: 0 })
    y: number;

  @Prop({ default: 0 })
    width: number;

  @Prop({ default: 0 })
    height: number;

  @Prop({ default: 0 })
    rotation: number;

  @Prop({ default: 1 })
    opacity: number;

  @Prop({ default: 0 })
    zIndex: number;

  @Prop()
    path?: string;

  @Prop({ type: ObjectStyleSchema })
    style?: ObjectStyle;
}

export const CanvasObjectSchema = SchemaFactory.createForClass(CanvasObject);
