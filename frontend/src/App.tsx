import { useState, useEffect, useCallback } from 'react';
import TouristForm from './components/TouristForm';
import TouristList from './components/TouristList';
import { useInView } from './hooks/useInView';
import type { Turista } from './types/turista';
import { fetchTuristas } from './services/api';

const LUGARES_TURISTICOS = [
  {
    nombre: 'Jarabacoa',
    descripcion: 'Conocida como la Ciudad de la Eterna Primavera, ofrece clima fresco, ríos cristalinos y aventuras como rafting y canopy.',
    imagen: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
  },
  {
    nombre: 'Salto de Jimenoa',
    descripcion: 'Cascada impresionante de aguas cristalinas rodeada de vegetación tropical. Ideal para excursionismo y fotografía.',
    imagen: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=400&h=300&fit=crop',
  },
  {
    nombre: 'Santo Cerro',
    descripcion: 'Sitio histórico y religioso de gran importancia. Ofrece vistas panorámicas y una basílica que atrae peregrinos.',
    imagen: 'https://pbs.twimg.com/media/E3Tw8D0XEAUj_oG.jpg',
  },
  {
    nombre: 'Carnaval Vegano',
    descripcion: 'Una de las festividades más coloridas y tradicionales de República Dominicana, celebrado cada febrero.',
    imagen: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=300&fit=crop',
  },
];

export default function App() {
  const [turistas, setTuristas] = useState<Turista[]>([]);
  const [turistaEditando, setTuristaEditando] = useState<Turista | null>(null);
  const [loading, setLoading] = useState(true);

  // Carga la lista de turistas desde la API
  const loadTuristas = useCallback(async () => {
    try {
      const data = await fetchTuristas();
      setTuristas(data);
    } catch {
      setTuristas([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const descRef = useInView();
  const imgRef = useInView();
  const histRef = useInView();
  const lugaresRef = useInView();
  const formRef = useInView();

  useEffect(() => {
    loadTuristas();
  }, [loadTuristas]);

  return (
    <div className="min-h-screen overflow-x-hidden">
      <header className="relative min-h-[70vh] flex items-center justify-center py-20 px-4">
        <div className="absolute inset-0 bg-hero bg-cover bg-center" />
        <div className="absolute inset-0 bg-primary-accentDark/70" />
        <div className="relative max-w-4xl mx-auto text-center z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 tracking-tight">
            Turismo en La Vega
          </h1>
          <p className="text-white/90 text-lg md:text-xl max-w-xl mx-auto mb-8">
            Descubre la cultura, historia y belleza natural de La Vega
          </p>
          <a
            href="#registro-turistas"
            className="inline-block px-8 py-3 rounded-lg bg-white text-primary-accent font-semibold hover:bg-primary-light transition-colors duration-200"
          >
            Registrar visita
          </a>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-16 space-y-24">
        <section
          ref={descRef.ref}
          className={`transition-all duration-700 ${descRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-elegant-lg p-8 md:p-12 border border-primary-medium/50">
            <h2 className="text-2xl md:text-3xl font-bold text-primary-accent mb-6 flex items-center gap-2">
              <span className="w-1 h-8 bg-primary-dark rounded-full" />
              Descripción de la provincia
            </h2>
            <p className="text-primary-accent/90 leading-relaxed text-lg">
              La Vega es una provincia ubicada en la región del Cibao Central de la República Dominicana.
              Destaca por su importancia cultural, histórica y turística. Es conocida por el Carnaval Vegano,
              uno de los más tradicionales del país, y por sus paisajes naturales que incluyen montañas,
              ríos y cascadas. La provincia combina historia colonial, fe religiosa y aventura al aire libre.
            </p>
          </div>
        </section>

        <section
          ref={imgRef.ref}
          className={`space-y-8 transition-all duration-700 delay-100 ${imgRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-primary-accent text-center">
            Imágenes representativas
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="group rounded-2xl overflow-hidden shadow-elegant hover:shadow-elegant-xl transition-all duration-500 border border-primary-medium/30 hover:scale-[1.02]">
              <div className="overflow-hidden">
                <img
                  src="https://pbs.twimg.com/media/E3Tw8D0XEAUj_oG.jpg"
                  alt="Santo Cerro"
                  className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <p className="p-5 bg-gradient-to-r from-primary to-primary-medium text-primary-accent font-semibold text-center">
                El Santo Cerro — Vista panorámica
              </p>
            </div>
            <div className="group rounded-2xl overflow-hidden shadow-elegant hover:shadow-elegant-xl transition-all duration-500 border border-primary-medium/30 hover:scale-[1.02]">
              <div className="overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=600&h=400&fit=crop"
                  alt="Salto de Jimenoa"
                  className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <p className="p-5 bg-gradient-to-r from-primary to-primary-medium text-primary-accent font-semibold text-center">
                El Salto de Jimenoa — Cascada natural
              </p>
            </div>
          </div>
        </section>

        <section
          ref={histRef.ref}
          className={`transition-all duration-700 delay-200 ${histRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-elegant-lg p-8 md:p-12 border border-primary-medium/50">
            <h2 className="text-2xl md:text-3xl font-bold text-primary-accent mb-6 flex items-center gap-2">
              <span className="w-1 h-8 bg-primary-dark rounded-full" />
              Historia de La Vega
            </h2>
            <p className="text-primary-accent/90 leading-relaxed text-lg space-y-4">
              La ciudad de La Vega fue fundada en 1495 por Cristóbal Colón durante la colonización española.
              La antigua ciudad de La Vega Vieja fue un importante asentamiento colonial hasta que un terremoto
              en 1562 la destruyó. La provincia ha sido escenario de eventos históricos relevantes y ha
              desarrollado una identidad cultural única. Con el tiempo, La Vega se consolidó como centro
              agrícola y comercial del Cibao, y hoy es un destino turístico que combina patrimonio histórico,
              naturaleza y tradiciones vivas como el famoso Carnaval.
            </p>
          </div>
        </section>

        <section
          ref={lugaresRef.ref}
          className={`space-y-10 transition-all duration-700 delay-300 ${lugaresRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-primary-accent text-center">
            Lugares turísticos
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {LUGARES_TURISTICOS.map((lugar, i) => (
              <article
                key={lugar.nombre}
                className={`group bg-white rounded-2xl shadow-elegant overflow-hidden border border-primary-medium/30 hover:shadow-elegant-xl hover:-translate-y-2 transition-all duration-400 animate-scale-in ${
                  i === 0 ? 'animate-delay-500' : i === 1 ? 'animate-delay-600' : i === 2 ? 'animate-delay-700' : 'animate-delay-800'
                }`}
              >
                <div className="overflow-hidden h-48">
                  <img
                    src={lugar.imagen}
                    alt={lugar.nombre}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-primary-accent text-lg mb-2 group-hover:text-primary-accentDark transition-colors">
                    {lugar.nombre}
                  </h3>
                  <p className="text-sm text-primary-accent/80 leading-relaxed">{lugar.descripcion}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="registro-turistas"
          ref={formRef.ref}
          className={`space-y-10 transition-all duration-700 delay-500 ${formRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-primary-accent mb-2">
              Registro de turistas
            </h2>
            <p className="text-primary-accent/80">Complete el formulario para registrar su visita</p>
          </div>
          <TouristForm
            turistaEditando={turistaEditando}
            onSuccess={loadTuristas}
            onCancelEdit={() => setTuristaEditando(null)}
          />
          {loading ? (
            <div className="flex flex-col gap-3 py-12">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`h-14 rounded-xl bg-primary/50 animate-pulse-soft ${
                    i === 1 ? 'animate-delay-150' : i === 2 ? 'animate-delay-300' : i === 3 ? 'animate-delay-450' : ''
                  }`}
                />
              ))}
            </div>
          ) : (
            <TouristList
              turistas={turistas}
              onEdit={setTuristaEditando}
              onRefresh={loadTuristas}
            />
          )}
        </section>
      </main>

      <footer className="bg-gradient-to-r from-primary-accent to-primary-accentDark text-primary-light py-8 mt-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="font-medium">Turismo en La Vega</p>
          <p className="text-sm opacity-90 mt-1">Proyecto académico</p>
        </div>
      </footer>
    </div>
  );
}
