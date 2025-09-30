import { ExpressAA } from "../expressjs-aa/ExpressAA";
import { GET_transaction__id_Req } from '../expressjs-aa/api/GET_transaction__id';
import { transaction_detail_response } from '../ts-schema/transaction_detail_response';
import { verifyToken } from "../../fn/auth";
import { transaction } from "../model/table/transaction";
import { transaction_item } from "../model/table/transaction_item";

export function implement_GET_transaction__id(engine: ExpressAA) {
  engine.implement({
    endpoint: 'GET /transaction/:id',
    async fn(param: GET_transaction__id_Req): Promise<transaction_detail_response> {
      await verifyToken(param.headers.authorization);

      const transactionId = param.paths.id;

      const foundTransaction = await transaction.findOne({
        where: { id: transactionId, is_active: true },
      });

      if (!foundTransaction) {
        throw new Error("Transaction not found");
      }

      const data = await transaction_item.find({
        where: { transaction_id: transactionId , is_active: true},
        relations: ["otm_product_id"]
      })

      return {
        ...foundTransaction,
        transaction_item: data
      };
    }
  });
}
