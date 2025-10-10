"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const data_source_1 = require("./data-source");
const ExpressAA_1 = require("./lib-api/expressjs-aa/ExpressAA");
const implement_DELETE_category__id_1 = require("./lib-api/implementation/implement_DELETE_category__id");
const implement_DELETE_product__id_1 = require("./lib-api/implementation/implement_DELETE_product__id");
const implement_DELETE_transaction__id_1 = require("./lib-api/implementation/implement_DELETE_transaction__id");
const implement_DELETE_user__id_1 = require("./lib-api/implementation/implement_DELETE_user__id");
const implement_GET_category_1 = require("./lib-api/implementation/implement_GET_category");
const implement_GET_category__id_1 = require("./lib-api/implementation/implement_GET_category__id");
const implement_GET_product__id_1 = require("./lib-api/implementation/implement_GET_product__id");
const implement_GET_products_1 = require("./lib-api/implementation/implement_GET_products");
const implement_GET_transaction__id_1 = require("./lib-api/implementation/implement_GET_transaction__id");
const implement_GET_transactions_1 = require("./lib-api/implementation/implement_GET_transactions");
const implement_GET_user__id_1 = require("./lib-api/implementation/implement_GET_user__id");
const implement_GET_users_1 = require("./lib-api/implementation/implement_GET_users");
const implement_POST_category_1 = require("./lib-api/implementation/implement_POST_category");
const implement_POST_login_1 = require("./lib-api/implementation/implement_POST_login");
const implement_POST_product_1 = require("./lib-api/implementation/implement_POST_product");
const implement_POST_register_1 = require("./lib-api/implementation/implement_POST_register");
const implement_POST_transaction_1 = require("./lib-api/implementation/implement_POST_transaction");
const implement_PUT_category__id_1 = require("./lib-api/implementation/implement_PUT_category__id");
const implement_PUT_product__id_1 = require("./lib-api/implementation/implement_PUT_product__id");
const implement_PUT_user__id_1 = require("./lib-api/implementation/implement_PUT_user__id");
const system_param = {
    port: 3000,
    beforeStart() {
        return __awaiter(this, void 0, void 0, function* () {
            yield data_source_1.AppDataSource.initialize();
        });
    },
};
new ExpressAA_1.ExpressAA().init(system_param).then((e) => {
    (0, implement_POST_register_1.implement_POST_register)(e);
    (0, implement_POST_category_1.implement_POST_category)(e);
    (0, implement_POST_login_1.implement_POST_login)(e);
    (0, implement_GET_category_1.implement_GET_category)(e);
    (0, implement_GET_category__id_1.implement_GET_category__id)(e);
    (0, implement_PUT_category__id_1.implement_PUT_category__id)(e);
    (0, implement_DELETE_category__id_1.implement_DELETE_category__id)(e);
    (0, implement_GET_user__id_1.implement_GET_user__id)(e);
    (0, implement_GET_users_1.implement_GET_users)(e);
    (0, implement_PUT_user__id_1.implement_PUT_user__id)(e);
    (0, implement_DELETE_user__id_1.implement_DELETE_user__id)(e);
    (0, implement_GET_products_1.implement_GET_products)(e);
    (0, implement_PUT_product__id_1.implement_PUT_product__id)(e);
    (0, implement_GET_product__id_1.implement_GET_product__id)(e);
    (0, implement_POST_product_1.implement_POST_product)(e);
    (0, implement_DELETE_product__id_1.implement_DELETE_product__id)(e);
    (0, implement_POST_transaction_1.implement_POST_transaction)(e);
    (0, implement_GET_transactions_1.implement_GET_transactions)(e);
    (0, implement_GET_transaction__id_1.implement_GET_transaction__id)(e);
    (0, implement_DELETE_transaction__id_1.implement_DELETE_transaction__id)(e);
});
