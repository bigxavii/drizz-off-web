export const formatearFecha = (fecha: string): string =>
  new Date(fecha + 'T12:00:00').toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' })

export const hoyISO = (): string => new Date().toLocaleDateString('en-CA')
