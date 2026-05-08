import express from "express";
import cors from "cors";
import { corsConfig } from "./config/cors";
import morgan from "morgan";
import colors from "colors";
import { db } from "./config/db";
import authRoutes from "./routes/authRoutes";
import projectRoutes from "./routes/projectRoutes";

async function connectDb() {
    try {
        await db.authenticate();
        console.log(colors.magenta.bold("Conexión exitosa a la BD"));
    } catch (error) {
        console.log(colors.red.bold("Error al conectar a la BD"));
        console.error(error);
        process.exit(1);
    }
}
connectDb();

const app = express();

app.use(cors(corsConfig));

// Logging
app.use(morgan("dev"));

// Leer datos de formularios
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);

export default app;