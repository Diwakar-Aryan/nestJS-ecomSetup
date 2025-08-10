import { IsNumber, IsObject, IsString, IsUrl } from 'class-validator';

export class CreateProductDto {
   @IsString({
      message: 'name must be string'
   })
   name: string;

   @IsString({
      message: 'description must be string'
   })
   description: string;
   @IsNumber()
   price: string;

   @IsUrl(
      { require_protocol: true },
      {
         message: 'image must be a valid url'
      })
   image: string

   @IsObject({
      message: 'specs must be valid object'
   })
   specs: Record<string, string>

}
