import { IsNumber } from 'class-validator';

import { CreateCanvasDto } from './canvas-create.dto';

export class CanvasResponseDto extends CreateCanvasDto {
  @IsNumber()
    id: number;
}
