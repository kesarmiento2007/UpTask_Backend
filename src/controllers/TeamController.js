"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TeamMemberController = void 0;
const User_1 = __importDefault(require("../models/User"));
const Team_1 = __importDefault(require("../models/Team"));
const Project_1 = __importDefault(require("../models/Project"));
class TeamMemberController {
    static findMemberByEmail = async (req, res) => {
        const { email } = req.body;
        const user = await User_1.default.findOne({
            where: { email },
            attributes: ["id", "email", "name"]
        });
        if (!user) {
            const error = new Error("Usuario No Encontrado");
            return res.status(404).json({ error: error.message });
        }
        if (req.project.userId === user.id) {
            const error = new Error("El manager no puede ser colaborador");
            return res.status(409).json({ error: error.message });
        }
        res.json(user);
    };
    static getProjectTeam = async (req, res) => {
        const project = await Project_1.default.findByPk(req.project.id, {
            include: [
                {
                    model: User_1.default,
                    as: "team",
                    attributes: ['id', 'email', 'name'],
                    through: {
                        attributes: []
                    }
                }
            ]
        });
        if (!project) {
            const error = new Error("El proyecto no existe");
            return res.status(404).json({ error: error.message });
        }
        res.json(project);
    };
    static addMemberById = async (req, res) => {
        const { id } = req.body;
        if (req.project.userId === id) {
            const error = new Error("El manager no puede ser colaborador");
            return res.status(409).json({ error: error.message });
        }
        const user = await User_1.default.findByPk(id);
        if (!user) {
            const error = new Error("Usuario No Encontrado");
            return res.status(404).json({ error: error.message });
        }
        const team = await Team_1.default.findOne({ where: {
                projectId: req.project.id,
                userId: user.id
            } });
        if (team) {
            const error = new Error("El usuario ya existe en el proyecto");
            return res.status(409).json({ error: error.message });
        }
        await Team_1.default.create({
            projectId: req.project.id,
            userId: user.id
        });
        res.send("Usuario agregado correctamente");
    };
    static removeMemberById = async (req, res) => {
        const { userId } = req.params;
        const team = await Team_1.default.findOne({ where: {
                projectId: req.project.id,
                userId
            } });
        if (!team) {
            const error = new Error("El usuario no existe en el proyecto");
            return res.status(404).json({ error: error.message });
        }
        await team.destroy();
        res.send("Usuario eliminado correctamente");
    };
}
exports.TeamMemberController = TeamMemberController;
