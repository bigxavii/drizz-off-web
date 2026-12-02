// public/data/sitio.json -> textos generales del sitio
export interface Beneficio {
  id: number
  titulo: string
  texto: string
}

export interface BloqueTexto {
  id: number
  titulo: string
  texto: string
}

export interface Sitio {
  marca: { nombre: string; eslogan: string; logo: string }
  hero: {
    etiqueta: string
    titulo: string
    texto: string
    imagen: string      // diseño de Canva 1920x800 (vacío = fondo negro)
    oscurecer: number   // 0 a 0.8: capa negra encima de la imagen para que se lea el texto
    franja: string[]
  }
  beneficios: Beneficio[]
  historia: { titulo: string; imagen: string; parrafos: string[]; valores: string[] }
  nosotros: BloqueTexto[]
  contacto: {
    correo: string
    horario: string
    ciudad: string
    redes: { instagram: string; tiktok: string; facebook: string; youtube: string }
  }
  tienda: { costoEnvio: number; envioGratisDesde: number }
}
