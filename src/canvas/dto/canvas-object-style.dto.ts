import { IsOptional, IsNumber, IsString } from 'class-validator';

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
