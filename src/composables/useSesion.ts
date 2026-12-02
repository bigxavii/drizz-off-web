import { ref, computed } from 'vue'
import type { Usuario, Rol, Permiso } from '../interfaces/usuario.interface'
import { leerGuardado, guardar } from '../helpers/storage'
import { useCarrito } from './useCarrito'

//Los usuarios se guardan en el navegador (localStorage, clave 'drizzoff-usuarios').

const permisosPorRol: Record<Rol, Permiso[]> = {
  usuario: ['perfil:ver', 'tienda:comprar', 'eventos:reservar'],
  admin: ['perfil:ver', 'tienda:comprar', 'eventos:reservar', 'admin:eventos'],
}

const cuentasIniciales: Usuario[] = [
  { nombre: 'Usuario Demo', correo: 'demo@correo.com', password: '1234', rol: 'usuario' },
  { nombre: 'Administrador', correo: 'admin@drizzoff.com', password: 'admin123', rol: 'admin' },
]

const usuarios = ref<Usuario[]>(leerGuardado<Usuario[]>('drizzoff-usuarios', cuentasIniciales))
const usuarioActual = ref<Usuario | null>(leerGuardado<Usuario | null>('drizzoff-sesion', null))

export const useSesion = () => {
  const esAdmin = computed(() => usuarioActual.value?.rol === 'admin')

  const tienePermiso = (permiso: Permiso): boolean => {
    if (!usuarioActual.value) return false
    const permisos = permisosPorRol[usuarioActual.value.rol] ?? []
    return permisos.includes(permiso)
  }

  const registrar = (nombre: string, correo: string, password: string): string => {
    correo = correo.trim().toLowerCase()
    if (!nombre.trim()) return 'Escribe tu nombre.'
    if (!correo.includes('@') || !correo.includes('.')) return 'Escribe un correo válido.'
    if (password.length < 4) return 'La contraseña debe tener al menos 4 caracteres.'
    if (usuarios.value.find(u => u.correo === correo)) return 'Ese correo ya está registrado.'

    const nuevo: Usuario = { nombre: nombre.trim(), correo, password, rol: 'usuario' }
    usuarios.value.push(nuevo)
    guardar('drizzoff-usuarios', usuarios.value)
    usuarioActual.value = nuevo
    guardar('drizzoff-sesion', nuevo)
    return ''
  }

  const iniciarSesion = (correo: string, password: string): string => {
    correo = correo.trim().toLowerCase()
    const encontrado = usuarios.value.find(u => u.correo === correo && u.password === password)
    if (!encontrado) return 'Correo o contraseña incorrectos.'
    usuarioActual.value = encontrado
    guardar('drizzoff-sesion', encontrado)
    return ''
  }

  const cerrarSesion = () => {
    usuarioActual.value = null
    localStorage.removeItem('drizzoff-sesion')
    const { vaciarCarrito, mostrarCarrito } = useCarrito()
    vaciarCarrito()
    mostrarCarrito.value = false
  }

  return { usuarioActual, esAdmin, tienePermiso, registrar, iniciarSesion, cerrarSesion }
}
