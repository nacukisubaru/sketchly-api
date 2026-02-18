import {
  IsArray, IsBoolean, IsIn, IsNumber, IsOptional, IsString, ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

import { CANVAS_OBJECT_TYPES } from '../../constants/common';

export class ObjectStyleDto {
  @IsOptional()
  @IsNumber()
    fontSize?: number;

  @IsOptional()
  @IsString()
    fontFamily?: string;

  @IsOptional()
  @IsString()
    fill?: string;
}

export class CanvasObjectDto {
  @IsString()
    id: string;

  @IsString()
  @IsIn(CANVAS_OBJECT_TYPES)
    type: (typeof CANVAS_OBJECT_TYPES)[number];

  @IsNumber()
    x: number;

  @IsNumber()
    y: number;

  @IsNumber()
    width: number;

  @IsNumber()
    height: number;

  @IsNumber()
    rotation: number;

  @IsNumber()
    opacity: number;

  @IsNumber()
    zIndex: number;

  @IsOptional()
  @IsString()
    path?: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => ObjectStyleDto)
    style?: ObjectStyleDto;
}

export class LayerDto {
  @IsString()
    id: string;

  @IsString()
    name: string;

  @IsNumber()
    order: number;

  @IsBoolean()
    isHidden: boolean;

  @IsBoolean()
    isLocked: boolean;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CanvasObjectDto)
    objects: CanvasObjectDto[];
}

export class CanvasResponseDto {
  @IsNumber()
    id: number;

  @IsString()
    name: string;

  @IsNumber()
    width: number;

  @IsNumber()
    height: number;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => LayerDto)
    layers: LayerDto[];
}
