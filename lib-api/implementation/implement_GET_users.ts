import { verifyToken } from "../../fn/auth";
import { ExpressAA } from "../expressjs-aa/ExpressAA";
import { GET_users_Req } from "../expressjs-aa/api/GET_users";
import { users_response } from "../ts-schema/users_response";
import { user } from "../model/table/user";

export function implement_GET_users(engine: ExpressAA) {
  engine.implement({
    endpoint: "GET /users",
    async fn(param: GET_users_Req): Promise<users_response[]> {
      await verifyToken(param.headers.authorization);

      const { limit, offset } = param.query;

      const users = await user.find({
        where: { is_active : true},
        skip: offset,
        take: limit,
        order: {id: "ASC"}
      });

      return users.map((u) => ({
        id: u.id,
        username: u.username,
        email: u.email
      }))
    },
  });
}
