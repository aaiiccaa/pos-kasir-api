"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const swagger_autogen_1 = __importDefault(require("swagger-autogen"));
const doc = {
    info: {
        title: 'API Docs',
        description: 'Dokumentasi API',
    },
    host: 'api-dev.nkrips.com',
    schemes: ['https'],
    definitions: {
        category_response: {
            id: 1,
            name: 'Makanan',
        },
    },
    components: {
        securitySchemes: {
            bearerAuth: {
                type: 'http',
                scheme: 'bearer',
                bearerFormat: 'JWT',
            },
        },
    },
    security: [{ bearerAuth: [] }],
};
const outputFile = "./swagger-output.json";
const endpointsFiles = [
    "./lib-api/implementation/implement_GET_category__id.ts",
    // tambahkan semua file implement lain
];
// SESUAIKAN dengan lokasi file indexmu
(0, swagger_autogen_1.default)()(outputFile, endpointsFiles, doc);
