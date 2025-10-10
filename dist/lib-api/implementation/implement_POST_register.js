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
exports.implement_POST_register = implement_POST_register;
const user_1 = require("../model/table/user");
const moment_1 = __importDefault(require("moment"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
function implement_POST_register(engine) {
    engine.implement({
        endpoint: "POST /register",
        fn(param) {
            return __awaiter(this, void 0, void 0, function* () {
                const { email, password, username } = param.body;
                const hashedPassword = yield bcryptjs_1.default.hash(password, 10);
                const data = new user_1.user();
                data.email = email;
                data.password = hashedPassword;
                data.username = username;
                data.created_at = (0, moment_1.default)().toDate();
                const saved_user = yield data.save();
                return {
                    email: saved_user.email,
                    username: saved_user.username,
                };
            });
        },
    });
}
