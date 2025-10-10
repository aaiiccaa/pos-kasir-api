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
exports.implement_POST_product = implement_POST_product;
const auth_1 = require("../../fn/auth");
const product_1 = require("../model/table/product");
const category_1 = require("../model/table/category");
function implement_POST_product(engine) {
    engine.implement({
        endpoint: "POST /product",
        fn(param) {
            return __awaiter(this, void 0, void 0, function* () {
                const { authorization } = param.headers;
                const user = (0, auth_1.verifyToken)(authorization);
                const { category_id, name, price, stock } = param.body;
                const check_category = yield category_1.category.findOne({
                    where: {
                        id: category_id,
                        is_active: true,
                    },
                });
                if (!check_category) {
                    throw new Error("Category not found.");
                }
                const data = new product_1.product();
                data.name = name;
                data.category_id = category_id;
                data.price = price;
                data.stock = stock;
                data.created_at = new Date();
                yield data.save();
                return true;
            });
        },
    });
}
