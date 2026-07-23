import jwt from 'jsonwebtoken';
import connection from '../db.js';
import bcrypt from 'bcrypt';

export async function register(req, res) {
    const { user, password, role } = req.body;
    const hash = await bcrypt.hash(password, 10);
    const sql = "INSERT INTO usuarios (usuario, password, rol) VALUES (?, ?, ?)";
    
    connection.query(sql, [user, hash, role], (err, result) => {
        if (err) return res.status(500).send({ status: "error" });
        return res.status(201).send({ status: "ok", redirect: "/" });
    });
}

export async function login(req, res) {
    const { user, password } = req.body;
    const sql = "SELECT * FROM usuarios WHERE usuario = ?";
    
    connection.query(sql, [user], async (err, results) => {
        if (err || results.length === 0) return res.status(400).send({ status: "error" });

        const usuarioDB = results[0];
        const match = await bcrypt.compare(password, usuarioDB.password);
        if (!match) return res.status(400).send({ status: "error" });

        // GUARDAMOS EL ID AQUÍ
        const token = jwt.sign(
            { id: usuarioDB.id, username: usuarioDB.usuario }, 
            process.env.JWT_SECRET,
            { expiresIn: '90d' }
        );

        res.cookie("jwt", token, { expires: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), httpOnly: true });
        return res.send({ status: "ok", redirect: "/proyecto" });
    });
}

export async function updateUser(req, res) {
    console.log("Marcoantonio: updateUser funciona");
    const { usuario, password } = req.body;
    const token = req.cookies.jwt;
    if (!token) return res.status(401).send({ status: "error" });

    try {
        const decodificado = jwt.verify(token, process.env.JWT_SECRET);
        const id = decodificado.id; // YA TIENE VALOR

        const hash = await bcrypt.hash(password, 10);
        const sql = "UPDATE usuarios SET usuario = ?, password = ? WHERE id = ?";
        connection.query(sql, [usuario, hash, id], (err) => {
            if (err) return res.status(500).send({ status: "error" });
            return res.send({ status: "ok" });
        });
    } catch (e) { return res.status(500).send({ status: "error" }); }
}

export async function deleteUser(req, res) {
    const token = req.cookies.jwt;
    if (!token) return res.status(401).send({ status: "error" });

    try {
        const decodificado = jwt.verify(token, process.env.JWT_SECRET);
        const id = decodificado.id; // YA TIENE VALOR

        const sql = "DELETE FROM usuarios WHERE id = ?";
        connection.query(sql, [id], (err) => {
            if (err) return res.status(500).send({ status: "error" });
            return res.send({ status: "ok" });
        });
    } catch (e) { return res.status(500).send({ status: "error" }); }
}