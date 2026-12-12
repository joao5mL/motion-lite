export const isVideoType = type => String(type || '').startsWith('video/')

export function loadMediaFile(file, { onReady, onError } = {}) {
  const reader = new FileReader()
  reader.onerror = () => onError?.(reader.error || new Error('Não foi possível ler o arquivo.'))
  reader.onload = () => {
    const src = String(reader.result)
    const type = file.type || 'application/octet-stream'
    const media = isVideoType(type) ? document.createElement('video') : new Image()
    if (media instanceof HTMLVideoElement) {
      media.preload = 'auto'
      media.playsInline = true
      media.muted = true
      media.onloadedmetadata = () => onReady?.({ media, src, type, width: media.videoWidth, height: media.videoHeight, duration: media.duration || 5 })
      media.onerror = () => onError?.(new Error('Não foi possível decodificar este vídeo.'))
    } else {
      media.onload = () => onReady?.({ media, src, type, width: media.naturalWidth, height: media.naturalHeight, duration: 5 })
      media.onerror = () => onError?.(new Error('Não foi possível decodificar esta imagem.'))
    }
    media.src = src
  }
  reader.readAsDataURL(file)
}

export function restoreMedia(src, type, onReady) {
  const media = isVideoType(type) ? document.createElement('video') : new Image()
  if (media instanceof HTMLVideoElement) {
    media.preload = 'auto'
    media.playsInline = true
    media.muted = true
    media.onloadedmetadata = () => onReady?.(media)
  } else {
    media.onload = () => onReady?.(media)
  }
  media.src = src
  return media
}

export function syncVideoMedia(layers, media, time, playing) {
  for (const layer of layers) {
    if (layer.type !== 'video') continue
    const video = media[layer.imgId]
    if (!(video instanceof HTMLVideoElement) || !Number.isFinite(video.duration)) continue
    const localTime = Math.max(0, Math.min(video.duration, time - (layer.st || 0)))
    if (Math.abs(video.currentTime - localTime) > 0.08) video.currentTime = localTime
    if (playing) video.play().catch(() => {})
    else if (!video.paused) video.pause()
  }
}
