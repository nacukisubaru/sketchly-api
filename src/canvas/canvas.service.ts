import { HttpStatus, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { AppErrorName } from '@/common/constants/errors';
import { AppException } from '@/common/exceptions';

import { Canvas, CanvasDocument } from './schemas/canvas.schema';
import { CreateCanvasDto } from './dto/canvas-create.dto';

@Injectable()
export class CanvasService {
  constructor(
    @InjectModel(Canvas.name)
    private readonly canvasModel: Model<CanvasDocument>,
  ) {}

  async findById(id: number): Promise<CanvasDocument> {
    const canvas = await this.canvasModel.findOne({ id }).exec();

    if (!canvas) {
      throw new AppException(AppErrorName.CANVAS_NOT_FOUND, HttpStatus.NOT_FOUND);
    }

    return canvas;
  }

  async create(dto: CreateCanvasDto): Promise<CanvasDocument> {
    const canvas = new this.canvasModel(dto);

    return canvas.save();
  }
}
