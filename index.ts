import { AppDataSource } from "./data-source";
import { ExpressAA, SystemParam } from "./lib-api/expressjs-aa/ExpressAA";
import { implement_DELETE_category__id } from "./lib-api/implementation/implement_DELETE_category__id";
import { implement_DELETE_product__id } from "./lib-api/implementation/implement_DELETE_product__id";
import { implement_DELETE_transaction__id } from "./lib-api/implementation/implement_DELETE_transaction__id";
import { implement_DELETE_user__id } from "./lib-api/implementation/implement_DELETE_user__id";
import { implement_GET_category } from "./lib-api/implementation/implement_GET_category";
import { implement_GET_category__id } from "./lib-api/implementation/implement_GET_category__id";
import { implement_GET_product__id } from "./lib-api/implementation/implement_GET_product__id";
import { implement_GET_products } from "./lib-api/implementation/implement_GET_products";
import { implement_GET_transaction__id } from "./lib-api/implementation/implement_GET_transaction__id";
import { implement_GET_transactions } from "./lib-api/implementation/implement_GET_transactions";
import { implement_GET_user__id } from "./lib-api/implementation/implement_GET_user__id";
import { implement_GET_users } from "./lib-api/implementation/implement_GET_users";
import { implement_POST_category } from "./lib-api/implementation/implement_POST_category";
import { implement_POST_login } from "./lib-api/implementation/implement_POST_login";
import { implement_POST_product } from "./lib-api/implementation/implement_POST_product";
import { implement_POST_register } from "./lib-api/implementation/implement_POST_register";
import { implement_POST_transaction } from "./lib-api/implementation/implement_POST_transaction";
import { implement_PUT_category__id } from "./lib-api/implementation/implement_PUT_category__id";
import { implement_PUT_product__id } from "./lib-api/implementation/implement_PUT_product__id";
import { implement_PUT_user__id } from "./lib-api/implementation/implement_PUT_user__id";

const system_param: SystemParam = {
  port: 3001,
  async beforeStart() {
    await AppDataSource.initialize();
  },
};

new ExpressAA().init(system_param).then((e: ExpressAA) => {
  implement_POST_register(e);
  implement_POST_category(e);
  implement_POST_login(e);
  implement_GET_category(e);
  implement_GET_category__id(e);
  implement_PUT_category__id(e);
  implement_DELETE_category__id(e);
  implement_GET_user__id(e);
  implement_GET_users(e);
  implement_PUT_user__id(e);
  implement_DELETE_user__id(e);
  implement_GET_products(e);
  implement_PUT_product__id(e);
  implement_GET_product__id(e);
  implement_POST_product(e);
  implement_DELETE_product__id(e);
  implement_POST_transaction(e);
  implement_GET_transactions(e);
  implement_GET_transaction__id(e);
  implement_DELETE_transaction__id(e);
});
