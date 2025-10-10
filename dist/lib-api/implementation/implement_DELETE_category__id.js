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
exports.implement_DELETE_category__id = implement_DELETE_category__id;
const category_1 = require("../model/table/category");
const auth_1 = require("../../fn/auth");
function implement_DELETE_category__id(engine) {
    engine.implement({
        endpoint: "DELETE /category/:id",
        fn(param) {
            return __awaiter(this, void 0, void 0, function* () {
                yield (0, auth_1.verifyToken)(param.headers.authorization);
                const categoryId = param.paths.id;
                const foundCategory = yield category_1.category.findOne({
                    where: { id: categoryId, is_active: true },
                });
                if (!foundCategory) {
                    throw new Error("Category not found");
                }
                foundCategory.is_active = false;
                yield foundCategory.save();
                return true;
            });
        },
    });
}
