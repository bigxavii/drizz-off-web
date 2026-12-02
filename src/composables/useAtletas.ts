import { ref } from 'vue'
import type { Atleta } from '../interfaces/atleta.interface'

const atletas = ref<Atleta[]>([])

export const useAtletas = () => {
  const cargarAtletas = async () => {
    const resp = await fetch('/data/atletas.json')
    atletas.value = (await resp.json()) as Atleta[]
  }

  if (atletas.value.length === 0) cargarAtletas()

  return { atletas }
}
