import { ExpressAA } from "../expressjs-aa/ExpressAA";
import { POST_category_Req } from "../expressjs-aa/api/POST_category";
import { category } from "../model/table/category";
import moment from "moment";
import { verifyToken } from "../../fn/auth";

export function implement_POST_category(engine: ExpressAA) {
  engine.implement({
    endpoint: "POST /category",
    async fn(param: POST_category_Req): Promise<boolean> {
      const { name } = param.body;

      await verifyToken(param.headers.authorization);

      const data = new category();
      data.name = name;
      data.is_active = true;
      data.created_at = moment().toDate();

      await data.save();

      return true;
    },
  });
}
