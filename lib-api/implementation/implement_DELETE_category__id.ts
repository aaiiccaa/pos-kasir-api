import { ExpressAA } from "../expressjs-aa/ExpressAA";
import { DELETE_category__id_Req } from "../expressjs-aa/api/DELETE_category__id";
import { category } from "../model/table/category";
import { verifyToken } from "../../fn/auth";

export function implement_DELETE_category__id(engine: ExpressAA) {
  engine.implement({
    endpoint: "DELETE /category/:id",
    async fn(param: DELETE_category__id_Req): Promise<boolean> {
      await verifyToken(param.headers.authorization);

      const categoryId = param.paths.id;

      const foundCategory = await category.findOne({
        where: { id: categoryId, is_active: true},
      });

      if (!foundCategory) {
        throw new Error("Category not found");
      }

      foundCategory.is_active = false;

      await foundCategory.save();

      return true;
    },
  });
}
