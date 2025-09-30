import { transaction_payload } from '../../ts-schema/transaction_payload'
import { transaction_response } from '../../ts-schema/transaction_response'
import { Utility } from '../Utility';
import { ClassConstructor, Transform, Type, plainToInstance } from "class-transformer";
import { IsNotEmpty, IsNumber, IsObject, IsBoolean, IsOptional, IsISO8601, IsString, IsEnum, ValidateNested, IsArray, ValidationError, validateOrReject } from "class-validator";

class POST_transaction_Req_Headers {
  @IsNotEmpty({ message: 'authorization cannot be empty' })
  @IsString({ message: 'authorization must be a string' })
  authorization!: string
}
class POST_transaction_Req_Body {
  @IsNotEmpty({ message: 'data cannot be empty' })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => transaction_payload)
  data!: transaction_payload[]
}

export class POST_transaction_Req {
  @Type(() => POST_transaction_Req_Headers)
  headers!: POST_transaction_Req_Headers
  @Type(() => POST_transaction_Req_Body)
  body!: POST_transaction_Req_Body
}
export interface POST_transaction {
  endpoint: 'POST /transaction'
  fn: (param: POST_transaction_Req, Error: (param: Utility.ErrorParam<string>) => Utility.ErrorParam<string>) => Promise<transaction_response>
}
