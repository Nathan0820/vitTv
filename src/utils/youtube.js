const PLAYER_PARAMS = 'autoplay=1&rel=0&controls=0&disablekb=1&fs=0&playsinline=1'

// Accepts a YouTube video ID or a full YouTube URL
export const getYouTubeEmbedUrl = (idOrUrl) => {
  if (!idOrUrl) return ''
  const match = idOrUrl.match(/(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?/\s]{11})/)
  const videoId = match ? match[1] : idOrUrl
  return `https://www.youtube.com/embed/${videoId}?${PLAYER_PARAMS}`
}
