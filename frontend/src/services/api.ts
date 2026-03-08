import type { Turista, TuristaFormData } from '../types/turista';

// URL base: VITE_API_URL para Docker, vacío para desarrollo local (proxy o mismo host)
const API_BASE = (import.meta.env.VITE_API_URL || '') + '/api/turistas';

export async function fetchTuristas(): Promise<Turista[]> {
  const res = await fetch(API_BASE);
  if (!res.ok) throw new Error('Error al cargar turistas');
  return res.json();
}

export async function fetchTuristaById(id: string): Promise<Turista> {
  const res = await fetch(`${API_BASE}/${id}`);
  if (!res.ok) throw new Error('Turista no encontrado');
  return res.json();
}

/** Crea turista. No requiere id (lo genera la DB). */
export async function createTurista(data: Omit<TuristaFormData, 'id'>): Promise<void> {
  const payload = {
    ...data,
    edad: parseInt(data.edad, 10),  // Backend espera número
  };
  const res = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || 'Error al registrar turista');
}

export async function updateTurista(id: string, data: Omit<TuristaFormData, 'id'>): Promise<void> {
  const payload = {
    ...data,
    edad: parseInt(data.edad, 10),
  };
  const res = await fetch(`${API_BASE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || 'Error al actualizar turista');
}

export async function deleteTurista(id: string): Promise<void> {
  const res = await fetch(`${API_BASE}/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Error al eliminar turista');
}
