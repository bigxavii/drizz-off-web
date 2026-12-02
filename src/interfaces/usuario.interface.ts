// Dos niveles de acceso
export type Rol = 'usuario' | 'admin'

// Claves de permisos: cada ruta protegida pide una de estas claves
export type Permiso = 'perfil:ver' | 'tienda:comprar' | 'eventos:reservar' | 'admin:eventos'

export interface Usuario {
  nombre: string
  correo: string
  password: string   // OBSERVACIÓN: en texto plano solo porque no hay servidor
  rol: Rol
}
