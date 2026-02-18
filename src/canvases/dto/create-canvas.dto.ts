// dto/create-canvas.dto.ts
import { IsString, IsOptional, IsNumber } from 'class-validator';

export class CreateCanvasDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsNumber()
  id?: number; // если хочешь позволить задавать id вручную
}
