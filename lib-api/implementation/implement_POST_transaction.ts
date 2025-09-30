import { ExpressAA } from "../expressjs-aa/ExpressAA";
import { POST_transaction_Req } from "../expressjs-aa/api/POST_transaction";
import { verifyToken } from "../../fn/auth";
import { product } from "../model/table/product";
import { transaction } from "../model/table/transaction";
import { transaction_item } from "../model/table/transaction_item";
import { transaction_response } from "../ts-schema/transaction_response";
import moment from "moment";

export function implement_POST_transaction(engine: ExpressAA) {
  engine.implement({
    endpoint: "POST /transaction",
    async fn(param: POST_transaction_Req): Promise<transaction_response> {
      const user = await verifyToken(param.headers.authorization);
      const data = param.body.data;

      if (!Array.isArray(data) || data.length === 0) {
        throw new Error("Data must be a non-empty array");
      }

      let total = 0;
      const trxItems: transaction_item[] = [];

      for (const item of data) {
        if (!item.product_id || !item.qty) {
          throw new Error("Each item must have product_id and qty");
        }

        const productData = await product.findOne({ where: { id: item.product_id } });
        if (!productData) {
          throw new Error(`Product with ID ${item.product_id} not found`);
        }

        if (productData.stock < item.qty) {
          throw new Error(`Insufficient stock for product ID ${item.product_id}`);
        }

        productData.stock -= item.qty;
        await productData.save();

        const itemTotal = item.qty * productData.price;
        total += itemTotal;

        const trxItem = transaction_item.create({
          product_id: item.product_id,
          qty: item.qty,
          price: productData.price,
          total: itemTotal,
          created_at: moment().toDate(),
        });

        trxItems.push(trxItem);
      }

      const trx = transaction.create({
        user_id: user.id,
        total,
        created_at: moment().toDate(),
      });
      await trx.save();

      for (const trxItem of trxItems) {
        trxItem.transaction_id = trx.id;
        await trxItem.save();
      }

      return {
        total,
        items: trxItems,
      };
    },
  });
}
