"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.db = void 0;
const sequelize_typescript_1 = require("sequelize-typescript");
const dotenv_1 = __importDefault(require("dotenv"));
const Project_1 = __importDefault(require("../models/Project"));
const Task_1 = __importDefault(require("../models/Task"));
const User_1 = __importDefault(require("../models/User"));
const Token_1 = __importDefault(require("../models/Token"));
const Team_1 = __importDefault(require("../models/Team"));
const Note_1 = __importDefault(require("../models/Note"));
dotenv_1.default.config();
const useSsl = process.env.DATABASE_URL?.includes("render.com") ?? false;
exports.db = new sequelize_typescript_1.Sequelize(process.env.DATABASE_URL, {
    dialect: "postgres",
    dialectOptions: useSsl ? {
        ssl: {
            require: true,
            rejectUnauthorized: false
        }
    } : undefined,
    define: {
        timestamps: false
    },
    models: [Project_1.default, Task_1.default, User_1.default, Token_1.default, Team_1.default, Note_1.default]
});
