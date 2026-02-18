import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

import { CANVAS_OBJECT_TYPES, CanvasObjectType } from '../../common/constants/common';

import { ObjectStyle, ObjectStyleSchema } from './canvas-object-style.schema';

export type { CanvasObjectType };

@Schema({ _id: false })
export class CanvasObject {
  @Prop({ required: true })
    id: string;

  @Prop({ required: true, enum: CANVAS_OBJECT_TYPES })
    type: CanvasObjectType;

  @Prop({ required: true, default: 0 })
    x: number;

  @Prop({ required: true, default: 0 })
    y: number;

  @Prop({ required: true, default: 0 })
    width: number;

  @Prop({ required: true, default: 0 })
    height: number;

  @Prop({ required: true, default: 0 })
    rotation: number;

  @Prop({ required: true, default: 0 })
    opacity: number;

  @Prop()
    path?: string;

  @Prop({ type: ObjectStyleSchema })
    style?: ObjectStyle;
}

export const CanvasObjectSchema = SchemaFactory.createForClass(CanvasObject);
