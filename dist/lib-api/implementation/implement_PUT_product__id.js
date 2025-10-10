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
exports.implement_PUT_product__id = implement_PUT_product__id;
const product_1 = require("../model/table/product");
const auth_1 = require("../../fn/auth");
function implement_PUT_product__id(engine) {
    engine.implement({
        endpoint: "PUT /product/:id",
        fn(param) {
            return __awaiter(this, void 0, void 0, function* () {
                yield (0, auth_1.verifyToken)(param.headers.authorization);
                const productId = param.paths.id;
                const foundProduct = yield product_1.product.findOne({
                    where: { id: productId, is_active: true },
                });
                if (!foundProduct) {
                    throw new Error("product not found");
                }
                const { name, stock, price, category_id } = param.body;
                if (name)
                    foundProduct.name = name;
                if (stock)
                    foundProduct.stock = stock;
                if (price)
                    foundProduct.price = price;
                if (category_id)
                    foundProduct.category_id = category_id;
                yield foundProduct.save();
                return true;
            });
        },
    });
}
