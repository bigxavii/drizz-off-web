// Forma de los datos de public/data/productos.json y categorias.json
export type CategoriaSlug = 'playeras' | 'hoodies' | 'pants'

export interface Categoria {
  slug: CategoriaSlug
  nombre: string
  descripcion: string
  imagen: string
}

export interface Producto {
  id: number
  nombre: string
  categoria: CategoriaSlug
  precio: number
  gramaje: string
  estilo: string
  imagenes: string[]       // varias fotos; la primera es la portada
  disponible: boolean      // false = agotado
  destacado: boolean       // sale en "Lo más popular"
  nuevo: boolean           // sale en "Última colección"
  descripcion: string
  caracteristicas: string[]
  tallas: string[]
  tallasAgotadas: string[] // se muestran tachadas
  colores: string[]
}

// Lo que se guarda en el carrito: el producto más lo que eligió la persona.
// idUnico = id + talla + color (misma playera en otra talla = otra línea)
export interface ItemCarrito {
  idUnico: string
  nombre: string
  precio: number
  imagen: string
  talla: string
  color: string
  cantidad: number
}
