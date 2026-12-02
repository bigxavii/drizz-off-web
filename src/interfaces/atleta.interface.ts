// public/data/atletas.json (fotos en public/media/atletas/)
export type TipoAtleta = 'Culturista' | 'Influencer' | 'Patrocinado'

export interface Atleta {
  id: number
  nombre: string
  usuario: string       // el @ de redes
  disciplina: string    // ej. Culturismo, Powerlifting
  tipo: TipoAtleta
  foto: string          // foto principal; vacío = todavía no hay foto
  galeria: string[]     // fotos adicionales
  logros: string[]
  historia: string
  instagram: string     // link al perfil (vacío = pendiente)
}
