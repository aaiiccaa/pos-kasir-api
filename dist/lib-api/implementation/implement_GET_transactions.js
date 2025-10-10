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
exports.implement_GET_transactions = implement_GET_transactions;
const auth_1 = require("../../fn/auth");
const transaction_1 = require("../model/table/transaction");
const transaction_item_1 = require("../model/table/transaction_item");
function implement_GET_transactions(engine) {
    engine.implement({
        endpoint: 'GET /transactions',
        fn(param) {
            return __awaiter(this, void 0, void 0, function* () {
                yield (0, auth_1.verifyToken)(param.headers.authorization);
                const { limit, offset } = param.query;
                const transactions = yield transaction_1.transaction.find({
                    where: { is_active: true, },
                    skip: offset,
                    take: limit,
                    order: { id: "ASC" }
                });
                const result = [];
                for (const trx of transactions) {
                    const items = yield transaction_item_1.transaction_item.find({
                        where: {
                            transaction_id: trx.id,
                            is_active: true,
                        },
                        relations: ["otm_product_id"]
                    });
                    result.push(Object.assign(Object.assign({}, trx), { transaction_item: items }));
                }
                return result;
            });
        }
    });
}
