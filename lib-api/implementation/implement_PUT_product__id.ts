import { ExpressAA } from "../expressjs-aa/ExpressAA";
import { PUT_product__id_Req } from "../expressjs-aa/api/PUT_product__id";
import { product } from "../model/table/product";
import { verifyToken } from "../../fn/auth";

export function implement_PUT_product__id(engine: ExpressAA) {
  engine.implement({
    endpoint: "PUT /product/:id",
    async fn(param: PUT_product__id_Req): Promise<boolean> {
      await verifyToken(param.headers.authorization);

      const productId = param.paths.id;

      const foundProduct = await product.findOne({
        where: { id: productId, is_active: true },
      });

      if (!foundProduct) {
        throw new Error("product not found");
      }

      const { name, stock, price, category_id } = param.body;

      if (name) foundProduct.name = name;
      if (stock) foundProduct.stock = stock;
      if (price) foundProduct.price = price;
      if (category_id) foundProduct.category_id = category_id;

      await foundProduct.save();

      return true;
    },
  });
}
