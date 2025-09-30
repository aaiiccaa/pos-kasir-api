import { ExpressAA } from "../expressjs-aa/ExpressAA";
import { DELETE_user__id_Req } from '../expressjs-aa/api/DELETE_user__id';
import { verifyToken } from "../../fn/auth";
import { user } from "../model/table/user";

export function implement_DELETE_user__id(engine: ExpressAA) {
  engine.implement({
    endpoint: 'DELETE /user/:id',
    async fn(param: DELETE_user__id_Req): Promise<boolean> {
      await verifyToken(param.headers.authorization);

      const userId = param.paths.id;

      const foundUser = await user.findOne({
        where: { id: userId, is_active: true}
      })

      if (!foundUser) {
        throw new Error("User not found");
      }

      foundUser.is_active = false;

      await foundUser.save();

      return true;
    }
  });
}
