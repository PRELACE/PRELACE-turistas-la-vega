import { useState, useEffect } from 'react';
import type { Turista, TuristaFormData } from '../types/turista';
import { createTurista, updateTurista } from '../services/api';

const LUGARES_TURISTICOS = [
  'Jarabacoa',
  'Salto de Jimenoa',
  'Santo Cerro',
  'Carnaval Vegano',
  'Constanza',
  'La Vega Vieja',
];

// Valores iniciales: país por defecto RD, ID no se muestra (lo asigna la DB)
const initialForm: TuristaFormData = {
  id: '',
  nombre: '',
  apellido: '',
  pais_origen: 'República Dominicana',
  edad: '',
  correo: '',
  telefono: '',
  lugar_turistico: LUGARES_TURISTICOS[0],
};

interface TouristFormProps {
  turistaEditando: Turista | null;
  onSuccess: () => void;
  onCancelEdit: () => void;
}

const inputBase = "w-full px-4 py-3 rounded-xl border-2 border-primary-medium bg-primary-light/50 text-primary-accent placeholder-primary-accent/40 focus:outline-none focus:ring-4 focus:ring-primary-medium/30 focus:border-primary-dark transition-all duration-300";

export default function TouristForm({ turistaEditando, onSuccess, onCancelEdit }: TouristFormProps) {
  const [form, setForm] = useState<TuristaFormData>(initialForm);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Carga datos del turista al editar, o resetea al registrar nuevo
  useEffect(() => {
    if (turistaEditando) {
      setForm({
        id: turistaEditando.id,
        nombre: turistaEditando.nombre,
        apellido: turistaEditando.apellido,
        pais_origen: turistaEditando.pais_origen,
        edad: String(turistaEditando.edad),
        correo: turistaEditando.correo,
        telefono: turistaEditando.telefono,
        lugar_turistico: turistaEditando.lugar_turistico,
      });
    } else {
      setForm(initialForm);
    }
  }, [turistaEditando]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!form.nombre || !form.apellido || !form.pais_origen || !form.edad || !form.correo || !form.telefono || !form.lugar_turistico) {
      setError('Todos los campos son obligatorios');
      setLoading(false);
      return;
    }

    // Validación de edad: entre 1 y 120
    const edadNum = parseInt(form.edad, 10);
    if (isNaN(edadNum) || edadNum < 1 || edadNum > 120) {
      setError('La edad debe ser un número válido entre 1 y 120');
      setLoading(false);
      return;
    }

    try {
      if (turistaEditando) {
        await updateTurista(turistaEditando.id, {
          nombre: form.nombre,
          apellido: form.apellido,
          pais_origen: form.pais_origen,
          edad: form.edad,
          correo: form.correo,
          telefono: form.telefono,
          lugar_turistico: form.lugar_turistico,
        });
      } else {
        // Al crear: no enviamos id, la DB lo genera
        const { id: _id, ...dataSinId } = form;
        await createTurista(dataSinId);
      }
      setForm(initialForm);
      onSuccess();
      onCancelEdit();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al guardar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-elegant-lg p-6 md:p-10 border border-primary-medium/50 hover:shadow-elegant-xl transition-shadow duration-300"
    >
      <h2 className="text-xl md:text-2xl font-bold text-primary-accent mb-6 flex items-center gap-2">
        <span className="w-1 h-6 bg-primary-dark rounded-full" />
        {turistaEditando ? 'Editar turista' : 'Registrar turista'}
      </h2>

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-50 border-2 border-red-200 text-red-700 text-sm animate-fade-in">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-1">
          <label className="block text-sm font-semibold text-primary-accent">Nombre</label>
          <input
            type="text"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            className={inputBase}
            placeholder="Nombre"
          />
        </div>
        <div className="space-y-1">
          <label className="block text-sm font-semibold text-primary-accent">Apellido</label>
          <input
            type="text"
            name="apellido"
            value={form.apellido}
            onChange={handleChange}
            className={inputBase}
            placeholder="Apellido"
          />
        </div>
        <div className="space-y-1">
          <label className="block text-sm font-semibold text-primary-accent">País de origen</label>
          <input
            type="text"
            name="pais_origen"
            value={form.pais_origen}
            onChange={handleChange}
            className={inputBase}
            placeholder="País"
          />
        </div>
        <div className="space-y-1">
          <label className="block text-sm font-semibold text-primary-accent">Edad</label>
          <input
            type="number"
            name="edad"
            value={form.edad}
            onChange={handleChange}
            min="1"
            max="120"
            className={inputBase}
            placeholder="Edad"
          />
        </div>
        <div className="space-y-1">
          <label className="block text-sm font-semibold text-primary-accent">Correo electrónico</label>
          <input
            type="email"
            name="correo"
            value={form.correo}
            onChange={handleChange}
            className={inputBase}
            placeholder="correo@ejemplo.com"
          />
        </div>
        <div className="space-y-1">
          <label className="block text-sm font-semibold text-primary-accent">Teléfono</label>
          <input
            type="tel"
            name="telefono"
            value={form.telefono}
            onChange={handleChange}
            className={inputBase}
            placeholder="Teléfono"
          />
        </div>
        <div className="space-y-1">
          <label className="block text-sm font-semibold text-primary-accent">Lugar turístico a visitar</label>
          <select
            name="lugar_turistico"
            value={form.lugar_turistico}
            onChange={handleChange}
            className={`${inputBase} cursor-pointer`}
          >
            {LUGARES_TURISTICOS.map((lugar) => (
              <option key={lugar} value={lugar}>
                {lugar}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 mt-8">
        <button
          type="submit"
          disabled={loading}
          className="px-8 py-3 rounded-xl bg-primary-accent text-white font-semibold shadow-elegant hover:bg-primary-accentDark hover:scale-[1.02] hover:shadow-elegant-lg transition-all duration-300 disabled:opacity-60 disabled:hover:scale-100"
        >
          {loading ? 'Guardando...' : turistaEditando ? 'Actualizar' : 'Registrar'}
        </button>
        {turistaEditando && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="px-8 py-3 rounded-xl border-2 border-primary-dark text-primary-accent font-semibold hover:bg-primary hover:border-primary-accent transition-all duration-300"
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
