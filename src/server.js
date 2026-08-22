"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const cors_2 = require("./config/cors");
const morgan_1 = __importDefault(require("morgan"));
const colors_1 = __importDefault(require("colors"));
const db_1 = require("./config/db");
const authRoutes_1 = __importDefault(require("./routes/authRoutes"));
const projectRoutes_1 = __importDefault(require("./routes/projectRoutes"));
async function connectDb() {
    try {
        await db_1.db.authenticate();
        console.log(colors_1.default.magenta.bold("Conexión exitosa a la BD"));
    }
    catch (error) {
        console.log(colors_1.default.red.bold("Error al conectar a la BD"));
        console.error(error);
        process.exit(1);
    }
}
connectDb();
const app = (0, express_1.default)();
app.use((0, cors_1.default)(cors_2.corsConfig));
// Logging
app.use((0, morgan_1.default)("dev"));
// Leer datos de formularios
app.use(express_1.default.json());
// Routes
app.use("/api/auth", authRoutes_1.default);
app.use("/api/projects", projectRoutes_1.default);
exports.default = app;
