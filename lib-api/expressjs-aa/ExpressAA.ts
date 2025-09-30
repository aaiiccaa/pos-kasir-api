import 'reflect-metadata';
import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import { Utility } from './Utility';
import { ClassConstructor, Transform, Type, plainToInstance } from "class-transformer";
import { IsNotEmpty, IsNumber, IsObject, IsBoolean, IsOptional, IsISO8601, IsString, IsEnum, ValidateNested, IsArray, ValidationError, validateOrReject } from "class-validator"
import { POST_transaction } from '../expressjs-aa/api/POST_transaction';
import { GET_transactions } from '../expressjs-aa/api/GET_transactions';
import { GET_transaction__id } from '../expressjs-aa/api/GET_transaction__id';
import { DELETE_transaction__id } from '../expressjs-aa/api/DELETE_transaction__id';
import { POST_register } from '../expressjs-aa/api/POST_register';
import { POST_login } from '../expressjs-aa/api/POST_login';
import { GET_users } from '../expressjs-aa/api/GET_users';
import { GET_user__id } from '../expressjs-aa/api/GET_user__id';
import { PUT_user__id } from '../expressjs-aa/api/PUT_user__id';
import { DELETE_user__id } from '../expressjs-aa/api/DELETE_user__id';
import { POST_product } from '../expressjs-aa/api/POST_product';
import { GET_products } from '../expressjs-aa/api/GET_products';
import { GET_product__id } from '../expressjs-aa/api/GET_product__id';
import { PUT_product__id } from '../expressjs-aa/api/PUT_product__id';
import { DELETE_product__id } from '../expressjs-aa/api/DELETE_product__id';
import { POST_category } from '../expressjs-aa/api/POST_category';
import { GET_category } from '../expressjs-aa/api/GET_category';
import { GET_category__id } from '../expressjs-aa/api/GET_category__id';
import { PUT_category__id } from '../expressjs-aa/api/PUT_category__id';
import { DELETE_category__id } from '../expressjs-aa/api/DELETE_category__id';
import { POST_transaction_Req } from '../expressjs-aa/api/POST_transaction';
import { GET_transactions_Req } from '../expressjs-aa/api/GET_transactions';
import { GET_transaction__id_Req } from '../expressjs-aa/api/GET_transaction__id';
import { DELETE_transaction__id_Req } from '../expressjs-aa/api/DELETE_transaction__id';
import { POST_register_Req } from '../expressjs-aa/api/POST_register';
import { POST_login_Req } from '../expressjs-aa/api/POST_login';
import { GET_users_Req } from '../expressjs-aa/api/GET_users';
import { GET_user__id_Req } from '../expressjs-aa/api/GET_user__id';
import { PUT_user__id_Req } from '../expressjs-aa/api/PUT_user__id';
import { DELETE_user__id_Req } from '../expressjs-aa/api/DELETE_user__id';
import { POST_product_Req } from '../expressjs-aa/api/POST_product';
import { GET_products_Req } from '../expressjs-aa/api/GET_products';
import { GET_product__id_Req } from '../expressjs-aa/api/GET_product__id';
import { PUT_product__id_Req } from '../expressjs-aa/api/PUT_product__id';
import { DELETE_product__id_Req } from '../expressjs-aa/api/DELETE_product__id';
import { POST_category_Req } from '../expressjs-aa/api/POST_category';
import { GET_category_Req } from '../expressjs-aa/api/GET_category';
import { GET_category__id_Req } from '../expressjs-aa/api/GET_category__id';
import { PUT_category__id_Req } from '../expressjs-aa/api/PUT_category__id';
import { DELETE_category__id_Req } from '../expressjs-aa/api/DELETE_category__id';

type Endpoints = POST_transaction
  | GET_transactions
  | GET_transaction__id
  | DELETE_transaction__id
  | POST_register
  | POST_login
  | GET_users
  | GET_user__id
  | PUT_user__id
  | DELETE_user__id
  | POST_product
  | GET_products
  | GET_product__id
  | PUT_product__id
  | DELETE_product__id
  | POST_category
  | GET_category
  | GET_category__id
  | PUT_category__id
  | DELETE_category__id;
const classmap: any = {
  'POST /transaction': POST_transaction_Req,
  'GET /transactions': GET_transactions_Req,
  'GET /transaction/:id': GET_transaction__id_Req,
  'DELETE /transaction/:id': DELETE_transaction__id_Req,
  'POST /register': POST_register_Req,
  'POST /login': POST_login_Req,
  'GET /users': GET_users_Req,
  'GET /user/:id': GET_user__id_Req,
  'PUT /user/:id': PUT_user__id_Req,
  'DELETE /user/:id': DELETE_user__id_Req,
  'POST /product': POST_product_Req,
  'GET /products': GET_products_Req,
  'GET /product/:id': GET_product__id_Req,
  'PUT /product/:id': PUT_product__id_Req,
  'DELETE /product/:id': DELETE_product__id_Req,
  'POST /category': POST_category_Req,
  'GET /category': GET_category_Req,
  'GET /category/:id': GET_category__id_Req,
  'PUT /category/:id': PUT_category__id_Req,
  'DELETE /category/:id': DELETE_category__id_Req
}

export interface SystemParam {
  port?: number
  beforeStart?(): Promise<void>
}

export class ExpressAA {
  public express?: Express;

  public async init(param: SystemParam): Promise<ExpressAA> {
    if (param.beforeStart) {
      await param.beforeStart();
    }
    
    this.express = express();
    const port = param?.port ?? process.env.PORT ?? 3000;
    
    this.express.use(cors());
    this.express.use(express.json({limit: '5mb'}));
    this.express.set('trust proxy', true);
    this.express.listen(port, () => {
      console.log(`⚡️[server]: Server is running at http://localhost:${port}`);
    });
    
    return this;
  }

  private errorToString(list_error: ValidationError[]): string {
    return list_error.map(err => {
      const children: ValidationError[] | undefined = err.children;
      if (children && children.length > 0) {
        return this.errorToString(children);
      }
      const constrains: any = err.constraints;
      const keys = Object.keys(constrains);
      return keys.filter(key => constrains[key].length > 0).map(key => constrains[key]).join(', ');
    }).join(', ');
  }

  public async implement(endpoint: Endpoints) {
    if (!this.express) {
      throw new Error('ExpressJS has not been initialized yet');
    }

    const [method, url_path] = endpoint.endpoint.toLowerCase().split(' ');
    if (method === 'post' || method === 'put' || method === 'patch' || method === 'delete' || method === 'get') {
      this.express[method](url_path, async (req: Request, res: Response) => {

        const request_parameter: any = plainToInstance(classmap[method.toUpperCase() + ' ' + url_path], {
          body: req.body,
          headers: req.headers,
          paths: req.params,
          query: req.query
        });
        
        try {
          function validPHQBName(instance?: any) {
            return ['post', 'patch', 'put', 'get', 'delete'].includes(instance?.constructor?.name.split('_')[0].toLowerCase());
          }

          if (validPHQBName(request_parameter.paths)) {
            await validateOrReject(request_parameter.paths);
          }
          if (validPHQBName(request_parameter.headers)) {
            await validateOrReject(request_parameter.headers);
          }
          if (validPHQBName(request_parameter.query)) {
            await validateOrReject(request_parameter.query);
          }
          if (validPHQBName(request_parameter.body)) {
            await validateOrReject(request_parameter.body);
          }
        } catch (err_validation: any) {
          res.status(400).send(this.errorToString(err_validation));
          return;
        }

        try {
          const result = await endpoint.fn({
            body: request_parameter.body,
            paths: request_parameter.paths,
            headers: request_parameter.headers,
            query: request_parameter.query
          } as any, x => x);
          res.status(200).json(result);
        } catch (err: any) {
          if (err instanceof Utility.ErrorParam) {
            res.status(err.code).json(err);
            return;
          }
          const err_msg = err.toString();
          if (/^s*d{3}s*:/.test(err_msg)) {
            const [err_code, msg] = err_msg.split(':');
            res.status(+err_code.trim()).send(msg);
            return;
          }
          res.status(500).send(err_msg);
        }
      });
    } else {
      throw new Error(`Method "${method} ${url_path}" unsupported.`);
    }
  }
}
