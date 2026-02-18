// dto/create-canvas.dto.ts
import {
  ArrayMinSize,
  IsArray, IsNumber, IsString, ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

import { LayerDto } from './canvas-layer.dto';

export class CreateCanvasDto {
  @IsString()
    name: string;

  @IsNumber()
    width: number;

  @IsNumber()
    height: number;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => LayerDto)
    layers?: LayerDto[];
}
