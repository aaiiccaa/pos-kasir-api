import { ExpressAA } from "../expressjs-aa/ExpressAA";
import { GET_products_Req } from "../expressjs-aa/api/GET_products";
import { product } from "../model/table/product";
import { verifyToken } from "../../fn/auth";

export function implement_GET_products(engine: ExpressAA) {
  engine.implement({
    endpoint: "GET /products",
    async fn(param: GET_products_Req): Promise<product[]> {
      await verifyToken(param.headers.authorization);

      const { limit, offset, category_id } = param.query;

      const data = await product.find({
        where: {
          category_id,
          otm_category_id: {
            is_active: true,
          },
          is_active : true
        },
        skip : offset,
        take : limit,
      });
      
    return data;
    },
  });
}
