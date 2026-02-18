import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { autoIncrementPlugin } from '../plugins/autoincrement';

import { CanvasesController } from './canvases.controller';
import { CanvasesService } from './canvases.service';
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
  controllers: [CanvasesController],
  providers: [CanvasesService],
})
export class CanvasesModule {}
