"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthEmail = void 0;
const nodemailer_1 = require("../config/nodemailer");
class AuthEmail {
    static sendConfirmationEmail = async ({ email, name, token }) => {
        const info = await nodemailer_1.transporter.sendMail({
            from: "UpTask <admin@uptask.com>",
            to: email,
            subject: "UpTask - Confirma tu cuenta",
            text: "UpTask - Confirma tu cuenta",
            html: `
                <p>Hola ${name}, has creado tu cuenta en UpTask, ya casi esta todo listo, solo debes confirmar tu cuenta</p>
                    <p>Visita el siguiente enlace:</p>
                    <a href="${process.env.FRONTEND_URL}/auth/confirm-account">Confirmar Cuenta</a>
                    <p>E ingresa el código de confirmación: <b>${token}</b></p>
                    <p>Este token expira en 10 minutos</p>
            `
        });
    };
    static sendPasswordResetToken = async ({ email, name, token }) => {
        const info = await nodemailer_1.transporter.sendMail({
            from: "UpTask <admin@uptask.com>",
            to: email,
            subject: "UpTask - Restablece tu password",
            text: "UpTask - Restablece tu password",
            html: `
                <p>Hola ${name}, has solicitado restablecer tu password.</p>
                    <p>Visita el siguiente enlace:</p>
                    <a href="${process.env.FRONTEND_URL}/auth/new-password">Restablecer Password</a>
                    <p>E ingresa el código de confirmación: <b>${token}</b></p>
                    <p>Este token expira en 10 minutos</p>
            `
        });
    };
}
exports.AuthEmail = AuthEmail;
