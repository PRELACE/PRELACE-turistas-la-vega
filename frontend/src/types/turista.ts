export interface Turista {
  id: string;
  nombre: string;
  apellido: string;
  pais_origen: string;
  edad: number;
  correo: string;
  telefono: string;
  lugar_turistico: string;
  created_at?: string;
}

export interface TuristaFormData {
  id?: string;  // Opcional: la DB lo genera al crear
  nombre: string;
  apellido: string;
  pais_origen: string;
  edad: string;
  correo: string;
  telefono: string;
  lugar_turistico: string;
}
