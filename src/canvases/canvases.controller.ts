import {
  Body,
  Controller, Get, Param, Post, UsePipes, ValidationPipe,
} from '@nestjs/common';

import { CanvasesService } from './canvases.service';
import { CanvasIdParamDto } from './dto/params.dto';
import { CreateCanvasDto } from './dto/create-canvas.dto';

@Controller('canvases')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class CanvasesController {
  constructor(private readonly canvasesService: CanvasesService) {}

  @Get(':id')
  async findOne(@Param() params: CanvasIdParamDto) {
    return this.canvasesService.findById(params.id);
  }

  @Post()
  async create(@Body() dto: CreateCanvasDto) {
    return this.canvasesService.create(dto);
  }
}
