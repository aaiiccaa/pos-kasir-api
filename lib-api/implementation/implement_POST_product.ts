import { ExpressAA } from "../expressjs-aa/ExpressAA";
import { POST_product_Req } from "../expressjs-aa/api/POST_product";
import moment from "moment";
import { verifyToken } from "../../fn/auth";
import { product } from "../model/table/product";
import { category } from "../model/table/category";

export function implement_POST_product(engine: ExpressAA) {
  engine.implement({
    endpoint: "POST /product",
    async fn(param: POST_product_Req): Promise<boolean> {
      const { authorization } = param.headers;
      const user = verifyToken(authorization);

      const { category_id, name, price, stock } = param.body;

      const check_category = await category.findOne({
        where: {
          id: category_id,
          is_active: true,
        },
      });

      if(!check_category){
        throw new Error("Category not found.")
      }

      const data = new product();
      data.name = name;
      data.category_id = category_id;
      data.price = price;
      data.stock = stock;
      data.created_at = new Date();

      await data.save();

      return true;
    },
  });
}
