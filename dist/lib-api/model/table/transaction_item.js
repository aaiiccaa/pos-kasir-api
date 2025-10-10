"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.transaction_item = void 0;
const typeorm_1 = require("typeorm");
const transaction_1 = require("../../model/table/transaction");
const product_1 = require("../../model/table/product");
let transaction_item = class transaction_item extends typeorm_1.BaseEntity {
};
exports.transaction_item = transaction_item;
__decorate([
    (0, typeorm_1.Column)({
        type: 'bigint',
        nullable: false,
    }),
    (0, typeorm_1.PrimaryGeneratedColumn)('increment'),
    __metadata("design:type", Number)
], transaction_item.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => transaction_1.transaction, x => x.id, { nullable: false }),
    (0, typeorm_1.JoinColumn)({ name: 'transaction_id' }),
    __metadata("design:type", transaction_1.transaction)
], transaction_item.prototype, "otm_transaction_id", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'transaction_id',
        type: 'bigint',
        nullable: false,
    }),
    __metadata("design:type", Number)
], transaction_item.prototype, "transaction_id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => product_1.product, x => x.id, { nullable: false }),
    (0, typeorm_1.JoinColumn)({ name: 'product_id' }),
    __metadata("design:type", product_1.product)
], transaction_item.prototype, "otm_product_id", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'product_id',
        type: 'bigint',
        nullable: false,
    }),
    __metadata("design:type", Number)
], transaction_item.prototype, "product_id", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'int',
        nullable: false,
    }),
    __metadata("design:type", Number)
], transaction_item.prototype, "qty", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'int',
        nullable: false,
    }),
    __metadata("design:type", Number)
], transaction_item.prototype, "price", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'int',
        nullable: false,
    }),
    __metadata("design:type", Number)
], transaction_item.prototype, "total", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'boolean',
        nullable: false,
        default: true,
    }),
    __metadata("design:type", Boolean)
], transaction_item.prototype, "is_active", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'timestamp',
        nullable: false,
    }),
    __metadata("design:type", Date)
], transaction_item.prototype, "created_at", void 0);
exports.transaction_item = transaction_item = __decorate([
    (0, typeorm_1.Entity)('transaction_item')
], transaction_item);
