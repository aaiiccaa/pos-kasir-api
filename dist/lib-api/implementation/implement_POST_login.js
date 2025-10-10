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
exports.implement_POST_login = implement_POST_login;
const user_1 = require("../model/table/user");
const jwt_1 = require("../../fn/jwt");
const token_1 = require("../model/table/token");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const moment_1 = __importDefault(require("moment"));
const typeorm_1 = require("typeorm");
function implement_POST_login(engine) {
    engine.implement({
        endpoint: "POST /login",
        fn(param) {
            return __awaiter(this, void 0, void 0, function* () {
                const { username, password } = param.body;
                const foundUser = yield user_1.user.findOne({ where: { username } });
                if (!foundUser) {
                    throw new Error("Invalid username or password");
                }
                const isMatch = yield bcryptjs_1.default.compare(password, foundUser.password);
                if (!isMatch) {
                    throw new Error("Invalid username or password");
                }
                yield token_1.token.delete({
                    expired_at: (0, typeorm_1.LessThan)((0, moment_1.default)().toDate()),
                });
                const { token: user_token, expiredAt } = (0, jwt_1.generateToken)(foundUser.id);
                const data = new token_1.token();
                data.token = user_token;
                data.expired_at = expiredAt;
                data.user_id = foundUser.id;
                yield data.save();
                return {
                    username: foundUser.username,
                    email: foundUser.email,
                    token: user_token,
                };
            });
        },
    });
}
