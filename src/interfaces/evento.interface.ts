// Los 5 tipos de evento que pide el proyecto
export type TipoEvento = 'Entrenamiento' | 'Pop-up' | 'Competencia' | 'Convivencia' | 'Lanzamiento'
export type Importancia = 'Alta' | 'Media' | 'Baja'

// public/data/eventos.json
export interface Evento {
  id: number
  nombre: string
  tipo: TipoEvento
  fechaInicio: string   // AAAA-MM-DD
  fechaFin: string      // AAAA-MM-DD
  horaInicio: string    // HH:MM (24 horas)
  horaFin: string
  descripcion: string
  importancia: Importancia
  lugar: string
  precio: number        // 0 = entrada libre
}

// public/data/tipos-evento.json -> ícono y color de cada tipo
export interface TipoEventoInfo {
  nombre: TipoEvento
  icono: string
  color: string
}
