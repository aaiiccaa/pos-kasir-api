import { ExpressAA } from "../expressjs-aa/ExpressAA";
import { GET_product__id_Req } from '../expressjs-aa/api/GET_product__id';
import { product } from '../model/table/product';
import { verifyToken } from "../../fn/auth";

export function implement_GET_product__id(engine: ExpressAA) {
  engine.implement({
    endpoint: 'GET /product/:id',
    async fn(param: GET_product__id_Req): Promise<product> {
      await verifyToken(param.headers.authorization);

      const productId = param.paths.id;

      const foundProduct = await product.findOne({
        where: { id: productId, is_active: true },
        relations: ["otm_category_id"]
      })

      if(!foundProduct) {
        throw new Error("Product not found")
      }

      return foundProduct;
    }
  });
}
