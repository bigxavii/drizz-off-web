export const leerGuardado = <T>(clave: string, valorInicial: T): T => {
  try {
    const guardado = localStorage.getItem(clave)
    return guardado ? (JSON.parse(guardado) as T) : valorInicial
  } catch {
    return valorInicial
  }
}

export const guardar = (clave: string, valor: unknown) => {
  localStorage.setItem(clave, JSON.stringify(valor))
}
