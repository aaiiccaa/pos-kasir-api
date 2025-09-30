import { transaction_detail_response } from '../../ts-schema/transaction_detail_response'
import { Utility } from '../Utility';
import { ClassConstructor, Transform, Type, plainToInstance } from "class-transformer";
import { IsNotEmpty, IsNumber, IsObject, IsBoolean, IsOptional, IsISO8601, IsString, IsEnum, ValidateNested, IsArray, ValidationError, validateOrReject } from "class-validator";

class GET_transactions_Req_Query {
  @IsOptional()
  @Transform((param?: any): number | null => (param?.value === null || param?.value === undefined || param?.value === '') ? null : parseFloat(param.value))
  @IsNumber({}, { message: 'limit must be a number (decimal)' })
  limit?: number
  @IsOptional()
  @Transform((param?: any): number | null => (param?.value === null || param?.value === undefined || param?.value === '') ? null : parseFloat(param.value))
  @IsNumber({}, { message: 'offset must be a number (decimal)' })
  offset?: number
}
class GET_transactions_Req_Headers {
  @IsNotEmpty({ message: 'authorization cannot be empty' })
  @IsString({ message: 'authorization must be a string' })
  authorization!: string
}

export class GET_transactions_Req {
  @Type(() => GET_transactions_Req_Query)
  query!: GET_transactions_Req_Query
  @Type(() => GET_transactions_Req_Headers)
  headers!: GET_transactions_Req_Headers
}
export interface GET_transactions {
  endpoint: 'GET /transactions'
  fn: (param: GET_transactions_Req, Error: (param: Utility.ErrorParam<string>) => Utility.ErrorParam<string>) => Promise<transaction_detail_response[]>
}
