export const formatearPrecio = (cantidad: number): string => `$${cantidad.toFixed(2)} MXN`

export const generarFolio = (prefijo: string): string => `${prefijo}-${Date.now()}`
