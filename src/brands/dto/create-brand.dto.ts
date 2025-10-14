import { IsString, MinLength } from "class-validator";

export class CreateBrandDto {

  //informacion que espero que me menaden mediante el post
  @IsString()
  @MinLength(3)
  name: string

}
