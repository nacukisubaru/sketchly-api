import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Canvas, CanvasDocument } from './schemas/canvas.schema';
import { CreateCanvasDto } from './dto/create-canvas.dto';

@Injectable()
export class CanvasesService {
  constructor(
    @InjectModel(Canvas.name)
    private readonly canvasModel: Model<CanvasDocument>,
  ) {}

  async findById(id: number): Promise<CanvasDocument> {
    const canvas = await this.canvasModel.findOne({ id }).exec();

    if (!canvas) {
      throw new NotFoundException(`Canvas with ID ${id} not found`);
    }
    
    return canvas;
  }

  async create(dto: CreateCanvasDto): Promise<CanvasDocument> {
    const canvas = new this.canvasModel(dto);

    return canvas.save();
  }
}
