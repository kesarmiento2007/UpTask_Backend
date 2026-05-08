import type { Request, Response } from "express";
import Note from "../models/Note";

export class NoteController {
    static createNote = async (req: Request, res: Response) => {
        const { content } = req.body;

        const note = Note.build();
        note.content = content
        note.createdBy = req.user.id;
        note.task = req.task.id;

        try {
            await note.save();
            res.send("Nota Agregada");
        } catch (error) {
            console.log(error);
        }
    }

    static deleteNote = async (req: Request, res: Response) => {
        const { noteId } = req.params;

        try {
            const note = await Note.findByPk(noteId);

            if(!note) {
                const error = new Error("Nota no Encontrado");
                return res.status(404).json({ error: error.message });
            }
            if(note.createdBy !== req.user.id) {
                const error = new Error("Accion no valida");
                return res.status(409).json({ error: error.message });
            }

            await note.destroy();
            res.send("Nota Eliminada");
        } catch (error) {
            console.log(error);
        }
    }
}