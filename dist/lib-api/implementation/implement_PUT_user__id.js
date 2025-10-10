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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.implement_PUT_user__id = implement_PUT_user__id;
const auth_1 = require("../../fn/auth");
const user_1 = require("../model/table/user");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
function implement_PUT_user__id(engine) {
    engine.implement({
        endpoint: "PUT /user/:id",
        fn(param) {
            return __awaiter(this, void 0, void 0, function* () {
                yield (0, auth_1.verifyToken)(param.headers.authorization);
                const userId = param.paths.id;
                const foundUser = yield user_1.user.findOne({
                    where: { id: userId, is_active: true },
                });
                if (!foundUser) {
                    throw new Error("User not found");
                }
                const { username, email, password } = param.body;
                if (username)
                    foundUser.username = username;
                if (email)
                    foundUser.email = email;
                if (password)
                    foundUser.password = yield bcryptjs_1.default.hash(password, 10);
                yield foundUser.save();
                return true;
            });
        },
    });
}
