import { Request, Response } from 'express';
import pool from '../db';
import { TuristaInput } from '../models/turista';

/** Obtiene todos los turistas ordenados por fecha de creación (más recientes primero) */
export async function getAllTuristas(_req: Request, res: Response) {
  try {
    const result = await pool.query(
      'SELECT id, nombre, apellido, pais_origen, edad, correo, telefono, lugar_turistico, created_at FROM turistas ORDER BY created_at DESC'
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error al obtener turistas:', error);
    res.status(500).json({ error: 'Error al obtener la lista de turistas' });
  }
}

export async function getTuristaById(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'SELECT * FROM turistas WHERE id = $1',
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Turista no encontrado' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error al obtener turista:', error);
    res.status(500).json({ error: 'Error al obtener el turista' });
  }
}

/** Crea un turista. El ID es generado automáticamente por la base de datos (UUID). */
export async function createTurista(req: Request, res: Response) {
  try {
    const data: TuristaInput = req.body;
    const { nombre, apellido, pais_origen, edad, correo, telefono, lugar_turistico } = data;

    if (!nombre || !apellido || !pais_origen || !edad || !correo || !telefono || !lugar_turistico) {
      return res.status(400).json({ error: 'Todos los campos son obligatorios' });
    }

    // No se envía id: la DB lo genera con gen_random_uuid()
    const result = await pool.query(
      `INSERT INTO turistas (nombre, apellido, pais_origen, edad, correo, telefono, lugar_turistico)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id`,
      [nombre, apellido, pais_origen, edad, correo, telefono, lugar_turistico]
    );

    res.status(201).json({ message: 'Turista registrado correctamente', id: result.rows[0].id });
  } catch (error) {
    console.error('Error al crear turista:', error);
    const pgError = error as { code?: string; detail?: string };
    // 23505: violación UNIQUE (ID duplicado)
    if (pgError.code === '23505') {
      return res.status(400).json({ error: 'Ya existe un turista con ese ID' });
    }
    // 23502: violación NOT NULL (tabla con esquema antiguo sin DEFAULT en id)
    if (pgError.code === '23502') {
      return res.status(400).json({
        error: 'La tabla turistas tiene un esquema antiguo. Ejecute en PostgreSQL: DROP TABLE turistas; y reinicie el backend.',
      });
    }
    const msg =
      process.env.NODE_ENV !== 'production' && (pgError.detail || (error as Error).message)
        ? `Error al registrar el turista: ${pgError.detail || (error as Error).message}`
        : 'Error al registrar el turista';
    res.status(500).json({ error: msg });
  }
}

export async function updateTurista(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const { nombre, apellido, pais_origen, edad, correo, telefono, lugar_turistico } = req.body;

    if (!nombre || !apellido || !pais_origen || !edad || !correo || !telefono || !lugar_turistico) {
      return res.status(400).json({ error: 'Todos los campos son obligatorios' });
    }

    const result = await pool.query(
      `UPDATE turistas SET nombre = $1, apellido = $2, pais_origen = $3, edad = $4, correo = $5, telefono = $6, lugar_turistico = $7
       WHERE id = $8 RETURNING *`,
      [nombre, apellido, pais_origen, edad, correo, telefono, lugar_turistico, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Turista no encontrado' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error al actualizar turista:', error);
    res.status(500).json({ error: 'Error al actualizar el turista' });
  }
}

export async function deleteTurista(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM turistas WHERE id = $1 RETURNING id', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Turista no encontrado' });
    }

    res.json({ message: 'Turista eliminado correctamente' });
  } catch (error) {
    console.error('Error al eliminar turista:', error);
    res.status(500).json({ error: 'Error al eliminar el turista' });
  }
}
