"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateUser = void 0;
const crypto_1 = require("crypto");
class CreateUser {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async execute(name, email) {
        const user = {
            id: (0, crypto_1.randomUUID)(),
            name,
            email,
            created_at: new Date()
        };
        return this.userRepository.create(user);
    }
}
exports.CreateUser = CreateUser;
