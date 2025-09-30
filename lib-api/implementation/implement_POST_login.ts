import { ExpressAA } from "../expressjs-aa/ExpressAA";
import { POST_login_Req } from "../expressjs-aa/api/POST_login";
import { login_response } from "../ts-schema/login_response";
import { user as users } from "../model/table/user";
import { generateToken } from "../../fn/jwt";
import { token } from "../model/table/token";
import bcrypt from "bcryptjs";
import moment from "moment";
import { LessThan } from "typeorm";

export function implement_POST_login(engine: ExpressAA) {
  engine.implement({
    endpoint: "POST /login",
    async fn(param: POST_login_Req): Promise<login_response> {
      const { username, password } = param.body;

      const foundUser = await users.findOne({ where: { username } });

      if (!foundUser) {
        throw new Error("Invalid username or password");
      }

      const isMatch = await bcrypt.compare(password, foundUser.password);
      if (!isMatch) {
        throw new Error("Invalid username or password");
      }

      await token.delete({
        expired_at: LessThan(moment().toDate()),
      });

      const { token: user_token, expiredAt } = generateToken(foundUser.id);

      const data = new token();
      data.token = user_token;
      data.expired_at = expiredAt;
      data.user_id = foundUser.id;
      await data.save();

      return {
        username: foundUser.username,
        email: foundUser.email,
        token: user_token,
      };
    },
  });
}
