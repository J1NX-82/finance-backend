"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.recordRoutes = void 0;
const express_1 = require("express");
const record_controller_1 = require("../controllers/record.controller");
const auth_1 = require("../middlewares/auth");
const validate_1 = require("../middlewares/validate");
const record_schema_1 = require("../schemas/record.schema");
exports.recordRoutes = (0, express_1.Router)();
// Protect all record routes
exports.recordRoutes.use(auth_1.authenticate);
exports.recordRoutes.get('/', (0, auth_1.requireRole)(['ADMIN', 'ANALYST']), (0, validate_1.validate)(record_schema_1.queryRecordsSchema), record_controller_1.getRecords);
exports.recordRoutes.get('/:id', (0, auth_1.requireRole)(['ADMIN', 'ANALYST']), (0, validate_1.validate)(record_schema_1.recordIdSchema), record_controller_1.getRecord);
exports.recordRoutes.post('/', (0, auth_1.requireRole)(['ADMIN']), (0, validate_1.validate)(record_schema_1.createRecordSchema), record_controller_1.createRecord);
exports.recordRoutes.put('/:id', (0, auth_1.requireRole)(['ADMIN']), (0, validate_1.validate)(record_schema_1.updateRecordSchema), record_controller_1.updateRecord);
exports.recordRoutes.delete('/:id', (0, auth_1.requireRole)(['ADMIN']), (0, validate_1.validate)(record_schema_1.recordIdSchema), record_controller_1.deleteRecord);
//# sourceMappingURL=record.routes.js.map