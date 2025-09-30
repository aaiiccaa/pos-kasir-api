import { verifyToken } from "../../fn/auth";
import { ExpressAA } from "../expressjs-aa/ExpressAA";
import { GET_transactions_Req } from '../expressjs-aa/api/GET_transactions';
import { transaction } from "../model/table/transaction";
import { transaction_item } from "../model/table/transaction_item";
import { transaction_detail_response } from '../ts-schema/transaction_detail_response';

export function implement_GET_transactions(engine: ExpressAA) {
  engine.implement({
    endpoint: 'GET /transactions',
    async fn(param: GET_transactions_Req): Promise<transaction_detail_response[]> {
      await verifyToken(param.headers.authorization);

      const { limit, offset } = param.query;

      const transactions = await transaction.find({
        where: {is_active: true,},
        skip: offset,
        take: limit,
        order: {id: "ASC"}
      });

      const result: transaction_detail_response[] = [];

      for (const trx of transactions) {
        const items = await transaction_item.find({
          where: {
            transaction_id: trx.id,
            is_active: true,
          },
          relations: ["otm_product_id"]
        });

        result.push({
          ...trx,
          transaction_item: items
        });
      }

      return result;
    }
  });
}
