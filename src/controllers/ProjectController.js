"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectController = void 0;
const Project_1 = __importDefault(require("../models/Project"));
const Task_1 = __importDefault(require("../models/Task"));
const User_1 = __importDefault(require("../models/User"));
const sequelize_1 = require("sequelize");
class ProjectController {
    static createProject = async (req, res) => {
        const project = Project_1.default.build(req.body);
        // Asigna un creador
        project.userId = req.user.id;
        try {
            await project.save();
            res.status(201).json({ message: "Proyecto Creado Correctamente" });
        }
        catch (error) {
            console.log(error);
        }
    };
    static getAllProjects = async (req, res) => {
        try {
            const projects = await Project_1.default.findAll({
                where: {
                    [sequelize_1.Op.or]: [
                        { userId: req.user.id },
                        { "$team.id$": req.user.id }
                    ]
                },
                include: [
                    {
                        model: User_1.default,
                        as: "team",
                        attributes: [],
                        through: { attributes: [] }
                    }
                ]
            });
            res.json(projects);
        }
        catch (error) {
            console.log(error);
        }
    };
    static getProjectById = async (req, res) => {
        const { id } = req.params;
        try {
            const project = await Project_1.default.findOne({
                where: {
                    id,
                    [sequelize_1.Op.or]: [
                        { userId: req.user.id },
                        { "$team.id$": req.user.id }
                    ]
                },
                include: [
                    { model: Task_1.default },
                    {
                        model: User_1.default,
                        as: "team",
                        attributes: [],
                        through: { attributes: [] }
                    }
                ]
            });
            if (!project) {
                const error = new Error("Proyecto no Encontrado");
                return res.status(404).json({ error: error.message });
            }
            res.json(project);
        }
        catch (error) {
            console.log(error);
        }
    };
    static updateProject = async (req, res) => {
        try {
            await req.project.update(req.body);
            res.json({ message: "Proyecto Actualizado" });
        }
        catch (error) {
            console.log(error);
        }
    };
    static deleteProject = async (req, res) => {
        try {
            await req.project.destroy();
            res.json({ message: "Proyecto Eliminado" });
        }
        catch (error) {
            console.log(error);
        }
    };
}
exports.ProjectController = ProjectController;
