import { ExpressAA } from "../expressjs-aa/ExpressAA";
import { POST_register_Req } from "../expressjs-aa/api/POST_register";
import { user } from "../model/table/user";
import { user_response } from "../ts-schema/user_response";
import moment from "moment";
import bcrypt from "bcryptjs";

export function implement_POST_register(engine: ExpressAA) {
  engine.implement({
    endpoint: "POST /register",
    async fn(param: POST_register_Req): Promise<user_response> {
      const { email, password, username } = param.body;

      const hashedPassword = await bcrypt.hash(password, 10);

      const data = new user();
      data.email = email;
      data.password = hashedPassword;
      data.username = username;
      data.created_at = moment().toDate();

      const saved_user = await data.save();

      return {
        email: saved_user.email,
        username: saved_user.username,
      };
    },
  });
}
