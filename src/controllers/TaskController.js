"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskController = void 0;
const Task_1 = __importDefault(require("../models/Task"));
const Project_1 = __importDefault(require("../models/Project"));
class TaskController {
    static createTask = async (req, res) => {
        try {
            const task = Task_1.default.build(req.body);
            task.projectId = req.project.id;
            await task.save();
            res.status(201).json({ message: "Tarea Creada Correctamente" });
        }
        catch (error) {
            res.status(500).json({ error: "Hubo un error" });
        }
    };
    static getProjectTasks = async (req, res) => {
        try {
            const tasks = await Project_1.default.findByPk(req.project.id, {
                include: [Task_1.default]
            });
            res.json(tasks);
        }
        catch (error) {
            res.status(500).json({ error: "Hubo un error" });
        }
    };
    static getTaskById = async (req, res) => {
        try {
            res.json(req.task);
        }
        catch (error) {
            res.status(500).json({ error: "Hubo un error" });
        }
    };
    static updateTask = async (req, res) => {
        try {
            req.task.name = req.body.name;
            req.task.description = req.body.description;
            await req.task.save();
            res.json({ message: "Tarea Actualizada Correctamente" });
        }
        catch (error) {
            res.status(500).json({ error: "Hubo un error" });
        }
    };
    static deleteTask = async (req, res) => {
        try {
            await req.task.destroy();
            res.json({ message: "Tarea Eliminada Correctamente" });
        }
        catch (error) {
            res.status(500).json({ error: "Hubo un error" });
        }
    };
    static updateStatus = async (req, res) => {
        try {
            const { status } = req.body;
            req.task.status = status;
            if (status === "pending") {
                req.task.completeBy = null;
            }
            else {
                req.task.completeBy = req.user.id;
            }
            await req.task.save();
            res.json({ message: "Tarea Actualizada" });
        }
        catch (error) {
            res.status(500).json({ error: "Hubo un error" });
        }
    };
}
exports.TaskController = TaskController;
