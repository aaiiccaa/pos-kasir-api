import * as jwt from "jsonwebtoken";
import moment from "moment";

const JWT_SECRET = "your_jwt_secret";
const TOKEN_EXPIRES_IN = "8h"; 

export const generateToken = (userId: number): { token: string; expiredAt: Date } => {
  const expiredAt = moment().add(8, "hour").toDate();
  const token = jwt.sign({ userId }, JWT_SECRET, { expiresIn: TOKEN_EXPIRES_IN });
  return { token, expiredAt };
};
 