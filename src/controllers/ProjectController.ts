import type { Request, Response } from "express";
import Project from "../models/Project";
import Task from "../models/Task";
import User from "../models/User";
import { Op } from "sequelize";

export class ProjectController {

    static createProject = async (req: Request, res: Response) => {

        const project = Project.build(req.body);

        // Asigna un creador
        project.userId = req.user.id;

        try {
            await project.save();
            res.status(201).json({ message: "Proyecto Creado Correctamente" });
        } catch (error) {
            console.log(error);
        }
    }

    static getAllProjects = async (req: Request, res: Response) => {

        try {
            const projects = await Project.findAll({
                where: {
                    [Op.or]: [
                        { userId: req.user.id },
                        { "$team.id$": req.user.id }
                    ]
                },
                include: [
                    {
                        model: User,
                        as: "team",
                        attributes: [],
                        through: { attributes: [] }
                    }
                ]
            });
            res.json(projects);
        } catch (error) {
            console.log(error);
        }
    }

    static getProjectById = async (req: Request, res: Response) => {

        const { id } = req.params;

        try {
            const project = await Project.findOne({
                where: {
                    id,
                    [Op.or]: [
                        { userId: req.user.id },
                        { "$team.id$": req.user.id }
                    ]
                },
                include: [
                    { model: Task },
                    { 
                        model: User, 
                        as: "team", 
                        attributes: [],
                        through: { attributes: [] } 
                    }
                ]
            });
            if(!project) {
                const error = new Error("Proyecto no Encontrado");
                return res.status(404).json({ error: error.message });
            }

            res.json(project);
        } catch (error) {
            console.log(error);
        }
    }

    static updateProject = async (req: Request, res: Response) => {

        try {
            await req.project.update(req.body);
            res.json({ message: "Proyecto Actualizado" });
        } catch (error) {
            console.log(error);
        }
    }

    static deleteProject = async (req: Request, res: Response) => {

        try {
            await req.project.destroy();
            res.json({ message: "Proyecto Eliminado" });
        } catch (error) {
            console.log(error);
        }
    }
}