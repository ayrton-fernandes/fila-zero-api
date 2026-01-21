"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.KnexUserRepository = void 0;
const connection_1 = __importDefault(require("../database/connection"));
class KnexUserRepository {
    async create(user) {
        await (0, connection_1.default)('users').insert(user);
        return user;
    }
    async findAll() {
        return (0, connection_1.default)('users').select('*');
    }
    async findById(id) {
        const user = await (0, connection_1.default)('users').where({ id }).first();
        return user || null;
    }
}
exports.KnexUserRepository = KnexUserRepository;
