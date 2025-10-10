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
exports.implement_POST_category = implement_POST_category;
const category_1 = require("../model/table/category");
const moment_1 = __importDefault(require("moment"));
const auth_1 = require("../../fn/auth");
function implement_POST_category(engine) {
    engine.implement({
        endpoint: "POST /category",
        fn(param) {
            return __awaiter(this, void 0, void 0, function* () {
                const { name } = param.body;
                yield (0, auth_1.verifyToken)(param.headers.authorization);
                const data = new category_1.category();
                data.name = name;
                data.is_active = true;
                data.created_at = (0, moment_1.default)().toDate();
                yield data.save();
                return true;
            });
        },
    });
}
