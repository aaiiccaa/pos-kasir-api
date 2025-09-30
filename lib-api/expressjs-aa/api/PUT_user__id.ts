import { Utility } from '../Utility';
import { ClassConstructor, Transform, Type, plainToInstance } from "class-transformer";
import { IsNotEmpty, IsNumber, IsObject, IsBoolean, IsOptional, IsISO8601, IsString, IsEnum, ValidateNested, IsArray, ValidationError, validateOrReject } from "class-validator";

class PUT_user__id_Req_Paths {
  @IsOptional()
  @Transform((param?: any): number | null => (param?.value === null || param?.value === undefined || param?.value === '') ? null : parseFloat(param.value))
  @IsNumber({}, { message: 'id must be a number (decimal)' })
  id!: number
}
class PUT_user__id_Req_Headers {
  @IsNotEmpty({ message: 'authorization cannot be empty' })
  @IsString({ message: 'authorization must be a string' })
  authorization!: string
}
class PUT_user__id_Req_Body {
  @IsOptional()
  @IsString({ message: 'username must be a string' })
  username?: string
  @IsOptional()
  @IsString({ message: 'email must be a string' })
  email?: string
  @IsOptional()
  @IsString({ message: 'password must be a string' })
  password?: string
}

export class PUT_user__id_Req {
  @Type(() => PUT_user__id_Req_Paths)
  paths!: PUT_user__id_Req_Paths
  @Type(() => PUT_user__id_Req_Headers)
  headers!: PUT_user__id_Req_Headers
  @Type(() => PUT_user__id_Req_Body)
  body!: PUT_user__id_Req_Body
}
export interface PUT_user__id {
  endpoint: 'PUT /user/:id'
  fn: (param: PUT_user__id_Req, Error: (param: Utility.ErrorParam<string>) => Utility.ErrorParam<string>) => Promise<boolean>
}
