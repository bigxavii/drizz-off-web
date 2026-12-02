// public/data/ayuda.json (preguntas frecuentes; también las usa el chat)
export interface PreguntaAyuda {
  id: number
  pregunta: string
  respuesta: string
  palabrasClave: string[] // si el mensaje del usuario trae una, el chat responde esto
}
