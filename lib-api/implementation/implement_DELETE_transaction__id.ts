import { verifyToken } from "../../fn/auth";
import { ExpressAA } from "../expressjs-aa/ExpressAA";
import { DELETE_transaction__id_Req } from '../expressjs-aa/api/DELETE_transaction__id';
import { transaction } from "../model/table/transaction";

export function implement_DELETE_transaction__id(engine: ExpressAA) {
  engine.implement({
    endpoint: 'DELETE /transaction/:id',
    async fn(param: DELETE_transaction__id_Req): Promise<boolean> {
      await verifyToken(param.headers.authorization);

      const transactionId = param.paths.id;

      const foundTransaction = await transaction.findOne({
        where: { id: transactionId, is_active: true}
      })

      if (!foundTransaction) {
        throw new Error("Transaction not found");
      }

      foundTransaction.is_active = false;

      await foundTransaction.save();

      return true;
    }
  });
}
