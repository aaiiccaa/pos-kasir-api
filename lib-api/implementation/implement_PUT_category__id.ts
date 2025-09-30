import { ExpressAA } from "../expressjs-aa/ExpressAA";
import { PUT_category__id_Req } from "../expressjs-aa/api/PUT_category__id";
import { verifyToken } from "../../fn/auth";
import { category } from "../model/table/category";

export function implement_PUT_category__id(engine: ExpressAA) {
  engine.implement({
    endpoint: "PUT /category/:id",
    async fn(param: PUT_category__id_Req): Promise<boolean> {
      await verifyToken(param.headers.authorization);

      const categoryId = param.paths.id;

      const foundCategory = await category.findOne({
        where: { id: categoryId, is_active: true },
      });

      if (!foundCategory) {
        throw new Error("Category not found");
      }

      foundCategory.name = param.body.name;

      await foundCategory.save();

      return true;
    },
  });
}
