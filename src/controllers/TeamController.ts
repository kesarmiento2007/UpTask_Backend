import type { Request, Response } from "express";
import User from "../models/User";
import Team from "../models/Team";
import Project from "../models/Project";

export class TeamMemberController {

    static findMemberByEmail = async (req: Request, res: Response) => {

        const { email } = req.body;

        const user = await User.findOne({ 
            where: { email },
            attributes: ["id", "email", "name"]
        });
        if(!user) {
            const error = new Error("Usuario No Encontrado");
            return res.status(404).json({error: error.message});
        }
        if(req.project.userId === user.id) {
            const error = new Error("El manager no puede ser colaborador");
            return res.status(409).json({error: error.message});
        }
        res.json(user);
    }

    static getProjectTeam = async (req: Request, res: Response) => {

        const project = await Project.findByPk(req.project.id, {
            include: [
                {
                    model: User,
                    as: "team",
                    attributes: ['id', 'email', 'name'],
                    through: { 
                        attributes: []
                    }
                }
            ]
        });

        if(!project) {
            const error = new Error("El proyecto no existe");
            return res.status(404).json({error: error.message});
        }

        res.json(project);
    }

    static addMemberById = async (req: Request, res: Response) => {

        const { id } = req.body;

        if(req.project.userId === id) {
            const error = new Error("El manager no puede ser colaborador");
            return res.status(409).json({error: error.message});
        }

        const user = await User.findByPk(id);
        if(!user) {
            const error = new Error("Usuario No Encontrado");
            return res.status(404).json({error: error.message});
        }

        const team = await Team.findOne({where: {
            projectId: req.project.id,
            userId: user.id 
        }});
        if(team) {
            const error = new Error("El usuario ya existe en el proyecto");
            return res.status(409).json({error: error.message});
        }

        await Team.create({
            projectId: req.project.id,
            userId: user.id
        });

        res.send("Usuario agregado correctamente");
    }

    static removeMemberById = async (req: Request, res: Response) => {

        const { userId } = req.params;

        const team = await Team.findOne({where: {
            projectId: req.project.id,
            userId 
        }});
        if(!team) {
            const error = new Error("El usuario no existe en el proyecto");
            return res.status(404).json({error: error.message});
        }

        await team.destroy();

        res.send("Usuario eliminado correctamente");
    }
}