// public/data/videos.json -> links a contenido multimedia
export interface Video {
  id: number
  titulo: string
  descripcion: string
  url: string        // .mp4 = video propio | link = Instagram, YouTube, etc. | vacío = próximamente
  miniatura: string
}
