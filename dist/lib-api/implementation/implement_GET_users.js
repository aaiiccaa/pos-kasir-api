"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.implement_GET_users = implement_GET_users;
const auth_1 = require("../../fn/auth");
const user_1 = require("../model/table/user");
function implement_GET_users(engine) {
    engine.implement({
        endpoint: "GET /users",
        fn(param) {
            return __awaiter(this, void 0, void 0, function* () {
                yield (0, auth_1.verifyToken)(param.headers.authorization);
                const { limit, offset } = param.query;
                const users = yield user_1.user.find({
                    where: { is_active: true },
                    skip: offset,
                    take: limit,
                    order: { id: "ASC" }
                });
                return users.map((u) => ({
                    id: u.id,
                    username: u.username,
                    email: u.email
                }));
            });
        },
    });
}
