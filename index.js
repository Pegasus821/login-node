import { fileURLToPath } from 'url';
import { dirname } from 'path';
const __dirname = dirname(fileURLToPath(import.meta.url));

import "dotenv/config";
import express from "express";
import path from "path";
import cookieParser from "cookie-parser";
import jwt from "jsonwebtoken";
import { login, register, updateUser, deleteUser } from "./controllers/authentication.controllers.js";

const app = express();
app.set("port", 4000);

app.use(express.static(path.resolve("public")));
app.use(express.json());
app.use(cookieParser());

function soloUsuarios(req, res, next) {
    const token = req.cookies.jwt;
    if (!token) return res.redirect("/");
    try {
        const verificado = jwt.verify(token, process.env.JWT_SECRET);
        req.user = verificado;
        next();
    } catch (error) {
        return res.redirect("/");
    }
}

app.get("/", (req, res) => res.sendFile(path.resolve("pages/login.html")));
app.get("/register", (req, res) => res.sendFile(path.resolve("pages/register.html")));
app.get("/proyecto", soloUsuarios, (req, res) => res.sendFile(path.resolve("pages/proyecto.html")));
app.get("/actualizar", soloUsuarios, (req, res) => res.sendFile(path.resolve("pages/actualizar.html")));

app.post("/api/login", login);
app.post("/api/register", register);

// Rutas definitivas
app.put("/update", updateUser);
app.delete("/delete", deleteUser);

app.listen(app.get("port"), () => {
    console.log(`Servidor activo en puerto ${app.get("port")}`);
});