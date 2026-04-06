"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = __importDefault(require("../app"));
const db_1 = require("../config/db");
describe('Auth Endpoints', () => {
    beforeAll(async () => {
        // Clean DB before tests
        await db_1.prisma.user.deleteMany();
    });
    afterAll(async () => {
        await db_1.prisma.$disconnect();
    });
    const testUser = {
        email: 'test@example.com',
        password: 'password123'
    };
    it('should register a new user as ADMIN (first user)', async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .post('/api/auth/register')
            .send(testUser);
        expect(res.status).toBe(201);
        expect(res.body.status).toBe('success');
        expect(res.body.data.user.role).toBe('ADMIN');
        expect(res.body.data.token).toBeDefined();
    });
    it('should properly login a valid user', async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .post('/api/auth/login')
            .send(testUser);
        expect(res.status).toBe(200);
        expect(res.body.status).toBe('success');
        expect(res.body.data.token).toBeDefined();
    });
});
//# sourceMappingURL=auth.spec.js.map