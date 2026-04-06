"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dashboardRoutes = void 0;
const express_1 = require("express");
const dashboard_controller_1 = require("../controllers/dashboard.controller");
const auth_1 = require("../middlewares/auth");
exports.dashboardRoutes = (0, express_1.Router)();
// Protect all dashboard routes
exports.dashboardRoutes.use(auth_1.authenticate);
exports.dashboardRoutes.use((0, auth_1.requireRole)(['ADMIN', 'ANALYST', 'VIEWER']));
exports.dashboardRoutes.get('/summary', dashboard_controller_1.getSummary);
exports.dashboardRoutes.get('/categories', dashboard_controller_1.getCategories);
exports.dashboardRoutes.get('/recent', dashboard_controller_1.getRecent);
exports.dashboardRoutes.get('/trends', dashboard_controller_1.getTrends);
//# sourceMappingURL=dashboard.routes.js.map