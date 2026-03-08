import type { Turista } from '../types/turista';
import { deleteTurista } from '../services/api';

interface TouristListProps {
  turistas: Turista[];
  onEdit: (turista: Turista) => void;
  onRefresh: () => void;
}

export default function TouristList({ turistas, onEdit, onRefresh }: TouristListProps) {
  const handleDelete = async (id: string) => {
    if (!confirm('¿Está seguro de eliminar este turista?')) return;
    try {
      await deleteTurista(id);
      onRefresh();
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Error al eliminar');
    }
  };

  if (turistas.length === 0) {
    return (
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-elegant p-12 border border-primary-medium/50 text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/50 flex items-center justify-center">
          <svg className="w-8 h-8 text-primary-accent/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
        <p className="text-primary-accent/80 font-medium">No hay turistas registrados</p>
        <p className="text-sm text-primary-accent/60 mt-1">Utilice el formulario para agregar uno</p>
      </div>
    );
  }

  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-elegant-lg border border-primary-medium/50 overflow-hidden hover:shadow-elegant-xl transition-shadow duration-300">
      {/* Encabezado */}
      <div className="px-4 sm:px-6 py-5 border-b border-primary-medium/40 bg-gradient-to-r from-primary via-primary-medium/90 to-primary-dark">
        <h2 className="text-lg sm:text-xl font-bold text-primary-accent flex items-center gap-2">
          <span className="w-1 h-6 bg-primary-accent rounded-full" />
          Turistas registrados
          <span className="ml-2 text-sm font-normal text-primary-accent/80">({turistas.length})</span>
        </h2>
      </div>

      {/* Vista móvil: tarjetas */}
      <div className="block md:hidden divide-y divide-primary-light/80">
        {turistas.map((t) => (
          <div
            key={t.id}
            className="px-4 py-5 hover:bg-primary/20 transition-colors duration-200"
          >
            <div className="flex flex-col gap-2">
              <div className="flex items-start justify-between gap-2">
                <p className="font-bold text-primary-accent text-base">
                  {t.nombre} {t.apellido}
                </p>
                <span className="shrink-0 text-xs px-2 py-1 rounded-full bg-primary-medium/80 text-primary-accent font-medium">
                  {t.edad} años
                </span>
              </div>
              <div className="grid grid-cols-1 gap-1 text-sm text-primary-accent/90">
                <p><span className="font-medium text-primary-accent/70">País:</span> {t.pais_origen}</p>
                <p><span className="font-medium text-primary-accent/70">Correo:</span> {t.correo}</p>
                <p><span className="font-medium text-primary-accent/70">Teléfono:</span> {t.telefono}</p>
                <p><span className="font-medium text-primary-accent/70">Lugar:</span> {t.lugar_turistico}</p>
              </div>
              <div className="flex gap-2 mt-3 pt-3 border-t border-primary-light/60">
                <button
                  onClick={() => onEdit(t)}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-primary-dark text-primary-accent text-sm font-semibold hover:bg-primary-accent hover:text-white transition-all active:scale-[0.98]"
                >
                  Editar
                </button>
                <button
                  onClick={() => handleDelete(t.id)}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-red-500/90 text-white text-sm font-semibold hover:bg-red-600 transition-all active:scale-[0.98]"
                >
                  Eliminar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Vista desktop: tabla */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-primary/80 text-primary-accent">
              <th className="px-4 py-4 text-left text-xs font-bold uppercase tracking-wider">Nombre</th>
              <th className="px-4 py-4 text-left text-xs font-bold uppercase tracking-wider">Apellido</th>
              <th className="px-4 py-4 text-left text-xs font-bold uppercase tracking-wider">País</th>
              <th className="px-4 py-4 text-left text-xs font-bold uppercase tracking-wider">Edad</th>
              <th className="px-4 py-4 text-left text-xs font-bold uppercase tracking-wider">Correo</th>
              <th className="px-4 py-4 text-left text-xs font-bold uppercase tracking-wider">Teléfono</th>
              <th className="px-4 py-4 text-left text-xs font-bold uppercase tracking-wider">Lugar turístico</th>
              <th className="px-4 py-4 text-right text-xs font-bold uppercase tracking-wider">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {turistas.map((t, i) => (
              <tr
                key={t.id}
                className={`border-b border-primary-light/60 transition-colors duration-200 hover:bg-primary/25 ${
                  i % 2 === 0 ? 'bg-white' : 'bg-primary/5'
                }`}
              >
                <td className="px-4 py-4 text-sm font-medium text-primary-accent">{t.nombre}</td>
                <td className="px-4 py-4 text-sm text-primary-accent/90">{t.apellido}</td>
                <td className="px-4 py-4 text-sm text-primary-accent/90">{t.pais_origen}</td>
                <td className="px-4 py-4 text-sm text-primary-accent/90">{t.edad}</td>
                <td className="px-4 py-4 text-sm text-primary-accent/90">{t.correo}</td>
                <td className="px-4 py-4 text-sm text-primary-accent/90">{t.telefono}</td>
                <td className="px-4 py-4 text-sm text-primary-accent/90">{t.lugar_turistico}</td>
                <td className="px-4 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => onEdit(t)}
                      className="px-3 py-2 rounded-lg bg-primary-dark text-primary-accent text-xs font-semibold hover:bg-primary-accent hover:text-white transition-all duration-200 hover:scale-105 active:scale-100"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(t.id)}
                      className="px-3 py-2 rounded-lg bg-red-500/90 text-white text-xs font-semibold hover:bg-red-600 transition-all duration-200 hover:scale-105 active:scale-100"
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
