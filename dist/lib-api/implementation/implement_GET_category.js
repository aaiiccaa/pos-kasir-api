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
exports.implement_GET_category = implement_GET_category;
const category_1 = require("../model/table/category");
const auth_1 = require("../../fn/auth");
function implement_GET_category(engine) {
    engine.implement({
        endpoint: "GET /category",
        fn(param) {
            return __awaiter(this, void 0, void 0, function* () {
                yield (0, auth_1.verifyToken)(param.headers.authorization);
                const { limit, offset } = param.query;
                const categories = yield category_1.category.find({
                    where: { is_active: true },
                    skip: offset,
                    take: limit,
                    order: { id: "ASC" }
                });
                return categories.map((c) => ({
                    id: c.id,
                    name: c.name,
                }));
            });
        },
    });
}
