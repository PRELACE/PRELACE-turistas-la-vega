import { Pool } from 'pg';

// Pool de conexiones a PostgreSQL
const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME || 'turismo_la_vega',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
});

/** Inicializa la base de datos y crea la tabla turistas si no existe. El ID se genera automáticamente. */
export async function initDb() {
  const client = await pool.connect();
  try {
    // Tabla turistas: id auto-generado (UUID), created_at por defecto
    await client.query(`
      CREATE TABLE IF NOT EXISTS turistas (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        nombre VARCHAR(100) NOT NULL,
        apellido VARCHAR(100) NOT NULL,
        pais_origen VARCHAR(100) NOT NULL,
        edad INTEGER NOT NULL,
        correo VARCHAR(150) NOT NULL,
        telefono VARCHAR(20) NOT NULL,
        lugar_turistico VARCHAR(150) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
  } finally {
    client.release();
  }
}

export default pool;
