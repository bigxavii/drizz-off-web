// public/data/noticias.json
export interface Noticia {
  id: number
  titulo: string
  fecha: string        // AAAA-MM-DD
  etiqueta: string
  imagen: string
  resumen: string
  contenido: string    // texto completo que se muestra con "Leer más"
}
