import { IsNotEmpty, IsOptional, IsString } from "class-validator";



export class UpdateCarDto {

  @IsOptional()
  @IsString()
  readonly id: string

  @IsString()
  @IsOptional()
  readonly brand?: string;

  @IsString()
  @IsOptional()
  readonly model?: string;
}