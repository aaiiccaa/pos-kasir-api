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
exports.login_response = void 0;
const class_validator_1 = require("class-validator");
class login_response {
}
exports.login_response = login_response;
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'username cannot be empty' }),
    (0, class_validator_1.IsString)({ message: 'username must be a string' }),
    __metadata("design:type", String)
], login_response.prototype, "username", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'email cannot be empty' }),
    (0, class_validator_1.IsString)({ message: 'email must be a string' }),
    __metadata("design:type", String)
], login_response.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'token cannot be empty' }),
    (0, class_validator_1.IsString)({ message: 'token must be a string' }),
    __metadata("design:type", String)
], login_response.prototype, "token", void 0);
