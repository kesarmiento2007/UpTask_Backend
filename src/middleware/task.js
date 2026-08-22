"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.taskExists = taskExists;
exports.taskBeLongsToProject = taskBeLongsToProject;
exports.hasAuthorization = hasAuthorization;
const Task_1 = __importDefault(require("../models/Task"));
const User_1 = __importDefault(require("../models/User"));
const Note_1 = __importDefault(require("../models/Note"));
async function taskExists(req, res, next) {
    try {
        const { taskId } = req.params;
        const task = await Task_1.default.findByPk(Array.isArray(taskId) ? taskId[0] : taskId, {
            include: [
                {
                    model: Note_1.default,
                    as: "notes",
                    include: [
                        {
                            model: User_1.default,
                            attributes: ["id", "name", "email"]
                        }
                    ]
                },
                {
                    model: User_1.default,
                    as: "completedByUser",
                    attributes: ["id", "name"]
                }
            ]
        });
        if (!task) {
            const error = new Error("Tarea no encontrada");
            return res.status(404).json({ error: error.message });
        }
        req.task = task;
        next();
    }
    catch (error) {
        res.status(500).json({ error: "Hubo un error" });
    }
}
function taskBeLongsToProject(req, res, next) {
    if (req.task.projectId.toString() !== req.project.id.toString()) {
        const error = new Error("Accion no valida");
        return res.status(404).json({ error: error.message });
    }
    next();
}
function hasAuthorization(req, res, next) {
    if (req.project.userId !== req.user.id) {
        const error = new Error("Accion no valida");
        return res.status(404).json({ error: error.message });
    }
    next();
}
