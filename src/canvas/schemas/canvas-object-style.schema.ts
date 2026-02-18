import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ _id: false })
export class ObjectStyle {
  @Prop({ default: 32 })
    fontSize?: number;

  @Prop({ default: 'Arial' })
    fontFamily?: string;

  @Prop({ default: '#000000' })
    fill?: string;
}

export const ObjectStyleSchema = SchemaFactory.createForClass(ObjectStyle);
