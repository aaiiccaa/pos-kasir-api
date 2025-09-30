import { ExpressAA } from "../expressjs-aa/ExpressAA";
import { DELETE_product__id_Req } from "../expressjs-aa/api/DELETE_product__id";
import { product } from "../model/table/product";
import { verifyToken } from "../../fn/auth";

export function implement_DELETE_product__id(engine: ExpressAA) {
  engine.implement({
    endpoint: "DELETE /product/:id",
    async fn(param: DELETE_product__id_Req): Promise<boolean> {
      await verifyToken(param.headers.authorization);

      const productId = param.paths.id;

      const foundProduct = await product.findOne({
        where: { id: productId, is_active: true },
      });

      if (!foundProduct) {
        throw new Error("Product not found");
      }

      foundProduct.is_active = false;

      await foundProduct.save();

      return true;
    },
  });
}
