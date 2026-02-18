import {
  Body,
  Controller, Get, Param, Post, UsePipes, ValidationPipe,
} from '@nestjs/common';

import { GetCanvasDto } from './dto/canvas-get.dto';
import { CreateCanvasDto } from './dto/canvas-create.dto';

import { CanvasService } from './canvas.service';

@Controller('canvases')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class CanvasController {
  constructor(private readonly canvasService: CanvasService) {}

  @Get(':id')
  async findOne(@Param() params: GetCanvasDto) {
    return this.canvasService.findById(params.id);
  }

  @Post()
  async create(@Body() dto: CreateCanvasDto) {
    return this.canvasService.create(dto);
  }
}
