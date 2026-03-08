"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllTuristas = getAllTuristas;
exports.getTuristaById = getTuristaById;
exports.createTurista = createTurista;
exports.updateTurista = updateTurista;
exports.deleteTurista = deleteTurista;
const db_1 = __importDefault(require("../db"));
async function getAllTuristas(_req, res) {
    try {
        const result = await db_1.default.query('SELECT id, nombre, apellido, pais_origen, edad, correo, telefono, lugar_turistico, created_at FROM turistas ORDER BY created_at DESC');
        res.json(result.rows);
    }
    catch (error) {
        console.error('Error al obtener turistas:', error);
        res.status(500).json({ error: 'Error al obtener la lista de turistas' });
    }
}
async function getTuristaById(req, res) {
    try {
        const { id } = req.params;
        const result = await db_1.default.query('SELECT * FROM turistas WHERE id = $1', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Turista no encontrado' });
        }
        res.json(result.rows[0]);
    }
    catch (error) {
        console.error('Error al obtener turista:', error);
        res.status(500).json({ error: 'Error al obtener el turista' });
    }
}
async function createTurista(req, res) {
    try {
        const data = req.body;
        const { id, nombre, apellido, pais_origen, edad, correo, telefono, lugar_turistico } = data;
        if (!id || !nombre || !apellido || !pais_origen || !edad || !correo || !telefono || !lugar_turistico) {
            return res.status(400).json({ error: 'Todos los campos son obligatorios' });
        }
        await db_1.default.query(`INSERT INTO turistas (id, nombre, apellido, pais_origen, edad, correo, telefono, lugar_turistico)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`, [id, nombre, apellido, pais_origen, edad, correo, telefono, lugar_turistico]);
        res.status(201).json({ message: 'Turista registrado correctamente' });
    }
    catch (error) {
        console.error('Error al crear turista:', error);
        if (error.code === '23505') {
            return res.status(400).json({ error: 'Ya existe un turista con ese ID' });
        }
        res.status(500).json({ error: 'Error al registrar el turista' });
    }
}
async function updateTurista(req, res) {
    try {
        const { id } = req.params;
        const { nombre, apellido, pais_origen, edad, correo, telefono, lugar_turistico } = req.body;
        if (!nombre || !apellido || !pais_origen || !edad || !correo || !telefono || !lugar_turistico) {
            return res.status(400).json({ error: 'Todos los campos son obligatorios' });
        }
        const result = await db_1.default.query(`UPDATE turistas SET nombre = $1, apellido = $2, pais_origen = $3, edad = $4, correo = $5, telefono = $6, lugar_turistico = $7
       WHERE id = $8 RETURNING *`, [nombre, apellido, pais_origen, edad, correo, telefono, lugar_turistico, id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Turista no encontrado' });
        }
        res.json(result.rows[0]);
    }
    catch (error) {
        console.error('Error al actualizar turista:', error);
        res.status(500).json({ error: 'Error al actualizar el turista' });
    }
}
async function deleteTurista(req, res) {
    try {
        const { id } = req.params;
        const result = await db_1.default.query('DELETE FROM turistas WHERE id = $1 RETURNING id', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Turista no encontrado' });
        }
        res.json({ message: 'Turista eliminado correctamente' });
    }
    catch (error) {
        console.error('Error al eliminar turista:', error);
        res.status(500).json({ error: 'Error al eliminar el turista' });
    }
}
