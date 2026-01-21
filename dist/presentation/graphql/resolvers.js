"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolvers = void 0;
const makeUser_1 = require("../../main/factories/makeUser");
exports.resolvers = {
    Query: {
        users: async () => {
            const getUsers = (0, makeUser_1.makeGetUsers)();
            return getUsers.execute();
        },
    },
    Mutation: {
        createUser: async (_, args) => {
            const createUser = (0, makeUser_1.makeCreateUser)();
            return createUser.execute(args.name, args.email);
        },
    },
};
