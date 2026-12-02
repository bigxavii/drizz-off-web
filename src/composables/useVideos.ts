import { ref } from 'vue'
import type { Video } from '../interfaces/video.interface'

const videos = ref<Video[]>([])

export const useVideos = () => {
  const cargarVideos = async () => {
    const resp = await fetch('/data/videos.json')
    videos.value = (await resp.json()) as Video[]
  }

  if (videos.value.length === 0) cargarVideos()

  return { videos }
}
