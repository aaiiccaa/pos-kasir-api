import { ExpressAA } from "../expressjs-aa/ExpressAA";
import { GET_category_Req } from "../expressjs-aa/api/GET_category";
import { category_response } from "../ts-schema/category_response";
import { category } from "../model/table/category";
import { verifyToken } from "../../fn/auth";

export function implement_GET_category(engine: ExpressAA) {
  engine.implement({
    endpoint: "GET /category",
    async fn(param: GET_category_Req): Promise<category_response[]> {
      await verifyToken(param.headers.authorization);

      const { limit, offset } = param.query;

      const categories = await category.find({
        where: { is_active: true},
        skip: offset,
        take: limit,
        order: {id: "ASC"}
      });

      return categories.map((c) => ({
        id: c.id,
        name: c.name,
      }));
    },
  });
}
