"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const supertest_1 = __importDefault(require("supertest"));
const app_1 = require("../../src/app");
(0, vitest_1.describe)('health endpoint', () => {
    (0, vitest_1.it)('returns ok', async () => {
        const app = (0, app_1.buildApp)();
        await app.ready();
        const res = await (0, supertest_1.default)(app.server).get('/health');
        (0, vitest_1.expect)(res.status).toBe(200);
        (0, vitest_1.expect)(res.body.status).toBe('ok');
        await app.close();
    });
});
