import { Sequelize } from "sequelize-typescript";
import dotenv from "dotenv";
import Project from "../models/Project";
import Task from "../models/Task";
import User from "../models/User";
import Token from "../models/Token";
import Team from "../models/Team";
import Note from "../models/Note";

dotenv.config();

const useSsl = process.env.DATABASE_URL?.includes("render.com") ?? false;

export const db = new Sequelize(process.env.DATABASE_URL, {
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
    models: [Project, Task, User, Token, Team, Note]
});