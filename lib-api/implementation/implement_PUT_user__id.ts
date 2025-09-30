import { verifyToken } from "../../fn/auth";
import { ExpressAA } from "../expressjs-aa/ExpressAA";
import { PUT_user__id_Req } from "../expressjs-aa/api/PUT_user__id";
import { user } from "../model/table/user";
import bcrypt from "bcryptjs";

export function implement_PUT_user__id(engine: ExpressAA) {
  engine.implement({
    endpoint: "PUT /user/:id",
    async fn(param: PUT_user__id_Req): Promise<boolean> {
      await verifyToken(param.headers.authorization);

      const userId = param.paths.id;

      const foundUser = await user.findOne({
        where: { id: userId, is_active: true },
      });

      if (!foundUser) {
        throw new Error("User not found");
      }

      const { username, email, password } = param.body;

      if (username) foundUser.username = username;
      if (email) foundUser.email = email;
      if (password) foundUser.password = await bcrypt.hash(password, 10);

      await foundUser.save();

      return true;
    },
  });
}
