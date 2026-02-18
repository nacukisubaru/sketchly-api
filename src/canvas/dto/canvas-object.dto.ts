import {
  IsIn, IsNumber, IsOptional, IsString, Matches, Max, Min, ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

import { IsAllowedUrl } from '@/common/decorators/is-allowed-url.decorator';
import { AppErrorMessage } from '@/common/constants/errors';
import { CANVAS_OBJECT_TYPES, REGEX_GENERATED_UID } from '@/common/constants/common';

import { ObjectStyleDto } from './canvas-object-style.dto';

export class CanvasObjectDto {
  @IsString()
  @Matches(REGEX_GENERATED_UID)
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
  @Min(-360)
  @Max(360)
    rotation: number;

  @IsNumber()
  @Min(0)
  @Max(100)
    opacity: number;

  @IsOptional()
  @IsString()
  @IsAllowedUrl(
    ['s3.amazonaws.com'],
    ['https'],
    { message: AppErrorMessage.ALLOWED_URL },
  )
    path?: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => ObjectStyleDto)
    style?: ObjectStyleDto;
}
