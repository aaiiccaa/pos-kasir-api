import { token } from "../lib-api/model/table/token";
import moment from "moment";

export async function verifyToken(authorization?: string) {
  if (!authorization) {
    throw new Error("Authorization header missing");
  }

  const rawToken = authorization.replace(/^Bearer\s+/i, "");

  const userToken = await token.findOne({
    where: { token: rawToken },
    relations: ["otm_user_id"],
  });

  if (!userToken) {
    throw new Error("Invalid token");
  }

  if (moment().isAfter(userToken.expired_at)) {
        throw new Error("Token expired");
      }

  return userToken.otm_user_id; 
}
