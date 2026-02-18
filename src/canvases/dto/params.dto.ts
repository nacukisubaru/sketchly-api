import { IsInt, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CanvasIdParamDto {
  @Type(() => Number)
  @IsInt({ message: 'Canvas ID must be an integer' })
  @Min(1, { message: 'Canvas ID must be a positive number' })
    id: number;
}
