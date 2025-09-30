import { ExpressAA } from "../expressjs-aa/ExpressAA";
import { GET_category__id_Req } from "../expressjs-aa/api/GET_category__id";
import { category_response } from "../ts-schema/category_response";
import { category } from "../model/table/category";
import { verifyToken } from "../../fn/auth";

export function implement_GET_category__id(engine: ExpressAA) {
  engine.implement({
    endpoint: "GET /category/:id",
    async fn(param: GET_category__id_Req): Promise<category_response> {
      await verifyToken(param.headers.authorization);

      const categoryId = param.paths.id;

      const foundCategory = await category.findOne({
        where: { id: categoryId, is_active: true },
      });

      if (!foundCategory) {
        throw new Error("Category not found");
      }

      return {
        id: foundCategory.id,
        name: foundCategory.name,
      };
    },
  });
}
