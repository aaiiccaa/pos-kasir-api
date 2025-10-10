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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.implement_POST_transaction = implement_POST_transaction;
const auth_1 = require("../../fn/auth");
const product_1 = require("../model/table/product");
const transaction_1 = require("../model/table/transaction");
const transaction_item_1 = require("../model/table/transaction_item");
const moment_1 = __importDefault(require("moment"));
function implement_POST_transaction(engine) {
    engine.implement({
        endpoint: "POST /transaction",
        fn(param) {
            return __awaiter(this, void 0, void 0, function* () {
                const user = yield (0, auth_1.verifyToken)(param.headers.authorization);
                const data = param.body.data;
                if (!Array.isArray(data) || data.length === 0) {
                    throw new Error("Data must be a non-empty array");
                }
                let total = 0;
                const trxItems = [];
                for (const item of data) {
                    if (!item.product_id || !item.qty) {
                        throw new Error("Each item must have product_id and qty");
                    }
                    const productData = yield product_1.product.findOne({ where: { id: item.product_id } });
                    if (!productData) {
                        throw new Error(`Product with ID ${item.product_id} not found`);
                    }
                    if (productData.stock < item.qty) {
                        throw new Error(`Insufficient stock for product ID ${item.product_id}`);
                    }
                    productData.stock -= item.qty;
                    yield productData.save();
                    const itemTotal = item.qty * productData.price;
                    total += itemTotal;
                    const trxItem = transaction_item_1.transaction_item.create({
                        product_id: item.product_id,
                        qty: item.qty,
                        price: productData.price,
                        total: itemTotal,
                        created_at: (0, moment_1.default)().toDate(),
                    });
                    trxItems.push(trxItem);
                }
                const trx = transaction_1.transaction.create({
                    user_id: user.id,
                    total,
                    created_at: (0, moment_1.default)().toDate(),
                });
                yield trx.save();
                for (const trxItem of trxItems) {
                    trxItem.transaction_id = trx.id;
                    yield trxItem.save();
                }
                return {
                    total,
                    items: trxItems,
                };
            });
        },
    });
}
