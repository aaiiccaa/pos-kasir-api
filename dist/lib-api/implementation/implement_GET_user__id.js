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
exports.implement_GET_user__id = implement_GET_user__id;
const auth_1 = require("../../fn/auth");
const user_1 = require("../model/table/user");
function implement_GET_user__id(engine) {
    engine.implement({
        endpoint: 'GET /user/:id',
        fn(param) {
            return __awaiter(this, void 0, void 0, function* () {
                yield (0, auth_1.verifyToken)(param.headers.authorization);
                const userId = param.paths.id;
                const foundUser = yield user_1.user.findOne({
                    where: { id: userId, is_active: true }
                });
                if (!foundUser) {
                    throw new Error("User not found");
                }
                return {
                    id: foundUser.id,
                    username: foundUser.username,
                    email: foundUser.email
                };
            });
        }
    });
}
