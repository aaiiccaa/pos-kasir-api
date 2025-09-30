import { Utility } from '../Utility';
import { ClassConstructor, Transform, Type, plainToInstance } from "class-transformer";
import { IsNotEmpty, IsNumber, IsObject, IsBoolean, IsOptional, IsISO8601, IsString, IsEnum, ValidateNested, IsArray, ValidationError, validateOrReject } from "class-validator";

class POST_product_Req_Headers {
  @IsNotEmpty({ message: 'authorization cannot be empty' })
  @IsString({ message: 'authorization must be a string' })
  authorization!: string
}
class POST_product_Req_Body {
  @IsNotEmpty({ message: 'name cannot be empty' })
  @IsString({ message: 'name must be a string' })
  name!: string
  @IsNotEmpty({ message: 'price cannot be empty' })
  @Transform((param?: any): number | null => (param?.value === null || param?.value === undefined || param?.value === '') ? null : parseFloat(param.value))
  @IsNumber({}, { message: 'price must be a number (decimal)' })
  price!: number
  @IsNotEmpty({ message: 'stock cannot be empty' })
  @Transform((param?: any): number | null => (param?.value === null || param?.value === undefined || param?.value === '') ? null : parseFloat(param.value))
  @IsNumber({}, { message: 'stock must be a number (decimal)' })
  stock!: number
  @IsNotEmpty({ message: 'category_id cannot be empty' })
  @Transform((param?: any): number | null => (param?.value === null || param?.value === undefined || param?.value === '') ? null : parseFloat(param.value))
  @IsNumber({}, { message: 'category_id must be a number (decimal)' })
  category_id!: number
}

export class POST_product_Req {
  @Type(() => POST_product_Req_Headers)
  headers!: POST_product_Req_Headers
  @Type(() => POST_product_Req_Body)
  body!: POST_product_Req_Body
}
export interface POST_product {
  endpoint: 'POST /product'
  fn: (param: POST_product_Req, Error: (param: Utility.ErrorParam<string>) => Utility.ErrorParam<string>) => Promise<boolean>
}
