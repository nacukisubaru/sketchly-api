import {
  IsArray, IsBoolean, IsNumber, IsString, Matches, Min, ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

import { REGEX_GENERATED_UID } from '@/common/constants/common';

import { CanvasObjectDto } from './canvas-object.dto';

export class LayerDto {
  @IsString()
  @Matches(REGEX_GENERATED_UID)
    id: string;

  @IsString()
    name: string;

  @IsNumber()
  @Min(0)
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
