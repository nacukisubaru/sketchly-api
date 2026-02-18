import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { autoIncrementPlugin } from '../plugins/autoincrement';

import { CanvasController } from './canvas.controller';
import { CanvasService } from './canvas.service';

import { Canvas, CanvasSchema } from './schemas/canvas.schema';

@Module({
  imports: [
    MongooseModule.forFeatureAsync([
      {
        name: Canvas.name,
        useFactory: () => {
          CanvasSchema.plugin(autoIncrementPlugin, {
            model: 'Canvas',
            field: 'id',
          });

          return CanvasSchema;
        },
      },
    ]),
  ],
  controllers: [CanvasController],
  providers: [CanvasService],
})
export class CanvasModule {}
