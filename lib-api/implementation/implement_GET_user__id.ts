import { verifyToken } from "../../fn/auth";
import { ExpressAA } from "../expressjs-aa/ExpressAA";
import { GET_user__id_Req } from '../expressjs-aa/api/GET_user__id';
import { users_response } from '../ts-schema/users_response'
import { user } from "../model/table/user";

export function implement_GET_user__id(engine: ExpressAA) {
  engine.implement({
    endpoint: 'GET /user/:id',
    async fn(param: GET_user__id_Req): Promise<users_response> {
      await verifyToken(param.headers.authorization);

      const userId = param.paths.id;

      const foundUser = await user.findOne({
        where: { id: userId, is_active: true}
      })

      if(!foundUser){
        throw new Error("User not found")
      }

      return {
        id: foundUser.id,
        username: foundUser.username,
        email: foundUser.email
      }
    }
  });
}
