"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NoteController = void 0;
const Note_1 = __importDefault(require("../models/Note"));
class NoteController {
    static createNote = async (req, res) => {
        const { content } = req.body;
        const note = Note_1.default.build();
        note.content = content;
        note.createdBy = req.user.id;
        note.task = req.task.id;
        try {
            await note.save();
            res.send("Nota Agregada");
        }
        catch (error) {
            console.log(error);
        }
    };
    static deleteNote = async (req, res) => {
        const { noteId } = req.params;
        try {
            const note = await Note_1.default.findByPk(Array.isArray(noteId) ? noteId[0] : noteId);
            if (!note) {
                const error = new Error("Nota no Encontrado");
                return res.status(404).json({ error: error.message });
            }
            if (note.createdBy !== req.user.id) {
                const error = new Error("Accion no valida");
                return res.status(409).json({ error: error.message });
            }
            await note.destroy();
            res.send("Nota Eliminada");
        }
        catch (error) {
            console.log(error);
        }
    };
}
exports.NoteController = NoteController;
