import type { Request, Response, NextFunction } from "express";
import Task from "../models/Task";
import User from "../models/User";
import Note from "../models/Note";

declare global {
    namespace Express {
        interface Request {
            task: Task;
        }
    }
}

export async function taskExists( req: Request, res: Response, next: NextFunction ) {
    try {
        const { taskId } = req.params;
        const task = await Task.findByPk(taskId, {
            include: [
                {
                    model: Note,
                    as: "notes",
                    include: [
                        {
                            model: User,
                            attributes: ["id", "name", "email"]
                        }
                    ]
                },
                {
                    model: User,
                    as: "completedByUser",
                    attributes: ["id", "name"]
                }
            ]
        });
        if(!task) {
            const error = new Error("Tarea no encontrada");
            return res.status(404).json({ error: error.message });
        }
        req.task = task;
        next();
    } catch (error) {
        res.status(500).json({ error: "Hubo un error" });
    }
}

export function taskBeLongsToProject( req: Request, res: Response, next: NextFunction ) {
    if(req.task.projectId.toString() !== req.project.id.toString()) {
        const error = new Error("Accion no valida");
        return res.status(404).json({ error: error.message });
    }
    next();
}

export function hasAuthorization(req: Request, res: Response, next: NextFunction) {
    if(req.project.userId !== req.user.id) {
        const error = new Error("Accion no valida");
        return res.status(404).json({ error: error.message });
    }
    next();
}