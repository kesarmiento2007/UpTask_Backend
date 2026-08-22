"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const User_1 = __importDefault(require("../models/User"));
const Token_1 = __importDefault(require("../models/Token"));
const auth_1 = require("../utils/auth");
const token_1 = require("../utils/token");
const jwt_1 = require("../utils/jwt");
const AuthEmail_1 = require("../emails/AuthEmail");
class AuthController {
    static createAccount = async (req, res) => {
        try {
            const { password, email } = req.body;
            // Prevenir duplicados
            const userExists = await User_1.default.findOne({ where: { email } });
            if (userExists) {
                const error = new Error("El Usuario ya esta registrado");
                return res.status(409).json({ error: error.message });
            }
            // Crear un usuario
            const user = User_1.default.build(req.body);
            // Hash Password
            user.password = await (0, auth_1.hashPassword)(password);
            await user.save();
            // Generar el token
            const token = Token_1.default.build();
            token.token = (0, token_1.generateToken)();
            token.userId = user.id;
            await token.save();
            // enviar el email
            AuthEmail_1.AuthEmail.sendConfirmationEmail({
                email: user.email,
                name: user.name,
                token: token.token
            });
            res.send("Cuenta creada, revisa tu email para confirmarla");
        }
        catch (error) {
            res.status(500).json({ error: "Hubo un error" });
        }
    };
    static confirmAccount = async (req, res) => {
        try {
            const { token } = req.body;
            const tokenExists = await Token_1.default.findOne({
                where: { token },
                include: User_1.default
            });
            if (!tokenExists) {
                const error = new Error("Token no valido");
                return res.status(404).json({ error: error.message });
            }
            if (tokenExists.isExpired) {
                await tokenExists.destroy();
                const error = new Error("El token ha expirado");
                return res.status(401).json({ error: error.message });
            }
            const user = tokenExists.user;
            user.confirmed = true;
            await Promise.all([
                user.save(),
                tokenExists.destroy()
            ]);
            res.send("Cuenta confirmada correctamente");
        }
        catch (error) {
            res.status(500).json({ error: "Hubo un error" });
        }
    };
    static login = async (req, res) => {
        try {
            const { email, password } = req.body;
            const user = await User_1.default.findOne({ where: { email } });
            // Revisar si el usuario existe
            if (!user) {
                const error = new Error("Usuario no encontrado");
                return res.status(404).json({ error: error.message });
            }
            // Revisar si el usuario ha confirmado su cuenta
            if (!user.confirmed) {
                // Eliminar el token anterior
                const lastToken = await Token_1.default.findOne({ where: { userId: user.id } });
                if (lastToken) {
                    await lastToken.destroy();
                }
                // Generar nuevo token
                const token = Token_1.default.build();
                token.token = (0, token_1.generateToken)();
                token.userId = user.id;
                await token.save();
                // enviar el email
                AuthEmail_1.AuthEmail.sendConfirmationEmail({
                    email: user.email,
                    name: user.name,
                    token: token.token
                });
                const error = new Error("La cuenta no ha sido confirmada, hemos enviado un e-mail de confirmacion");
                return res.status(401).json({ error: error.message });
            }
            // Revisar password
            const isPasswordCorrect = await (0, auth_1.checkPassword)(password, user.password);
            if (!isPasswordCorrect) {
                const error = new Error("Password Incorrecto");
                return res.status(401).json({ error: error.message });
            }
            const token = (0, jwt_1.generateJWT)({ id: user.id });
            res.send(token);
        }
        catch (error) {
            res.status(500).json({ error: "Hubo un error" });
        }
    };
    static requestConfirmationCode = async (req, res) => {
        try {
            const { email } = req.body;
            // Usuario exista
            const user = await User_1.default.findOne({ where: { email } });
            if (!user) {
                const error = new Error("El Usuario no esta registrado");
                return res.status(404).json({ error: error.message });
            }
            if (user.confirmed) {
                const error = new Error("El Usuario ya esta confirmado");
                return res.status(409).json({ error: error.message });
            }
            const lastToken = await Token_1.default.findOne({ where: { userId: user.id } });
            if (lastToken) {
                await lastToken.destroy();
            }
            // Generar nuevo token
            const token = Token_1.default.build();
            token.token = (0, token_1.generateToken)();
            token.userId = user.id;
            await token.save();
            // enviar el email
            AuthEmail_1.AuthEmail.sendConfirmationEmail({
                email: user.email,
                name: user.name,
                token: token.token
            });
            res.send("Se envio un nuevo token a tu e-mail");
        }
        catch (error) {
            res.status(500).json({ error: "Hubo un error" });
        }
    };
    static forgotPassword = async (req, res) => {
        try {
            const { email } = req.body;
            // Usuario exista
            const user = await User_1.default.findOne({ where: { email } });
            if (!user) {
                const error = new Error("El Usuario no esta registrado");
                return res.status(404).json({ error: error.message });
            }
            const lastToken = await Token_1.default.findOne({ where: { userId: user.id } });
            if (lastToken) {
                await lastToken.destroy();
            }
            // Generar nuevo token
            const token = Token_1.default.build();
            token.token = (0, token_1.generateToken)();
            token.userId = user.id;
            await token.save();
            // enviar el email
            AuthEmail_1.AuthEmail.sendPasswordResetToken({
                email: user.email,
                name: user.name,
                token: token.token
            });
            res.send("Revisa tu e-mail para instrucciones");
        }
        catch (error) {
            res.status(500).json({ error: "Hubo un error" });
        }
    };
    static validateToken = async (req, res) => {
        try {
            const { token } = req.body;
            const tokenExists = await Token_1.default.findOne({ where: { token } });
            if (!tokenExists) {
                const error = new Error("Token no valido");
                return res.status(404).json({ error: error.message });
            }
            if (tokenExists.isExpired) {
                await tokenExists.destroy();
                const error = new Error("El token ha expirado");
                return res.status(401).json({ error: error.message });
            }
            res.send("Token valido, define tu nuevo password");
        }
        catch (error) {
            res.status(500).json({ error: "Hubo un error" });
        }
    };
    static updatePasswordWithToken = async (req, res) => {
        try {
            const { token } = req.params;
            const { password } = req.body;
            const tokenExists = await Token_1.default.findOne({
                where: { token },
                include: User_1.default
            });
            if (!tokenExists) {
                const error = new Error("Token no valido");
                return res.status(404).json({ error: error.message });
            }
            if (tokenExists.isExpired) {
                await tokenExists.destroy();
                const error = new Error("El token ha expirado");
                return res.status(401).json({ error: error.message });
            }
            const user = tokenExists.user;
            user.password = await (0, auth_1.hashPassword)(password);
            await Promise.all([
                user.save(),
                tokenExists.destroy()
            ]);
            res.send("El password se modifico correctamente");
        }
        catch (error) {
            res.status(500).json({ error: "Hubo un error" });
        }
    };
    static user = async (req, res) => {
        return res.json(req.user);
    };
    static updateProfile = async (req, res) => {
        const { name, email } = req.body;
        try {
            if (email !== req.user.email) {
                const userExists = await User_1.default.findOne({ where: { email } });
                if (userExists) {
                    const error = new Error("Ese email ya esta registrado");
                    return res.status(409).json({ error: error.message });
                }
            }
            req.user.name = name;
            req.user.email = email;
            await req.user.save();
            res.send("Perfil actualizado correctamente");
        }
        catch (error) {
            res.status(500).json({ error: "Hubo un error" });
        }
    };
    static updateCurrentUserPassword = async (req, res) => {
        const { current_password, password } = req.body;
        const user = await User_1.default.findByPk(req.user.id);
        const isPasswordCorrect = await (0, auth_1.checkPassword)(current_password, user.password);
        if (!isPasswordCorrect) {
            const error = new Error("El password actual es incorrecto");
            return res.status(401).json({ error: error.message });
        }
        try {
            user.password = await (0, auth_1.hashPassword)(password);
            await user.save();
            res.send("El password se actualizo correctamente");
        }
        catch (error) {
            res.status(500).json({ error: "Hubo un error" });
        }
    };
    static checkPassword = async (req, res) => {
        const { password } = req.body;
        try {
            const user = await User_1.default.findByPk(req.user.id);
            const isPasswordCorrect = await (0, auth_1.checkPassword)(password, user.password);
            if (!isPasswordCorrect) {
                const error = new Error("Password Incorrecto");
                return res.status(401).json({ error: error.message });
            }
            res.send("Password Correcto");
        }
        catch (error) {
            res.status(500).json({ error: "Hubo un error" });
        }
    };
}
exports.AuthController = AuthController;
