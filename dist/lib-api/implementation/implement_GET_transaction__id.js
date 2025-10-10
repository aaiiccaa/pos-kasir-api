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
exports.implement_GET_transaction__id = implement_GET_transaction__id;
const auth_1 = require("../../fn/auth");
const transaction_1 = require("../model/table/transaction");
const transaction_item_1 = require("../model/table/transaction_item");
function implement_GET_transaction__id(engine) {
    engine.implement({
        endpoint: 'GET /transaction/:id',
        fn(param) {
            return __awaiter(this, void 0, void 0, function* () {
                yield (0, auth_1.verifyToken)(param.headers.authorization);
                const transactionId = param.paths.id;
                const foundTransaction = yield transaction_1.transaction.findOne({
                    where: { id: transactionId, is_active: true },
                });
                if (!foundTransaction) {
                    throw new Error("Transaction not found");
                }
                const data = yield transaction_item_1.transaction_item.find({
                    where: { transaction_id: transactionId, is_active: true },
                    relations: ["otm_product_id"]
                });
                return Object.assign(Object.assign({}, foundTransaction), { transaction_item: data });
            });
        }
    });
}
