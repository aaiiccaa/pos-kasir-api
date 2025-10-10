"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppDataSource = void 0;
const typeorm_1 = require("typeorm");
const config = {
    type: "postgres",
    host: '103.217.146.217',
    port: 47001,
    username: 'aisha',
    password: '3d343a7919',
    database: 'pos_kasir_6f021f6459fa401e970abec08da19f93', // <-- nama database
    synchronize: false,
    logging: false,
    migrations: [
        __dirname + '/migration/**.ts' // <-- path "migration" akan dijadikan acuan lokasi untuk men-generate migration database
    ],
    entities: [
        __dirname + '/lib-api/model/**/*.{ts,js}' // <-- "lib-api" = nama sesuai output keluaran generator kode
    ]
};
exports.AppDataSource = new typeorm_1.DataSource(config);
