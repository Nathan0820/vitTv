// loop restarts the line-up after its last video
const PLAYER_PARAMS = 'autoplay=1&rel=0&controls=0&disablekb=1&fs=0&playsinline=1&loop=1'

// Accepts a YouTube video ID or a full YouTube URL
const getVideoId = (idOrUrl) => {
  const match = idOrUrl.match(/(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?/\s]{11})/)
  return match ? match[1] : idOrUrl
}

// Plays every video in order, beginning with the one at startIndex
export const getYouTubeEmbedUrl = (videos, startIndex = 0) => {
  const ids = videos.map(getVideoId)
  const [first, ...rest] = [...ids.slice(startIndex), ...ids.slice(0, startIndex)]
  // YouTube only loops a single video if it is also listed as the playlist
  const playlist = rest.length ? rest : [first]
  return `https://www.youtube.com/embed/${first}?${PLAYER_PARAMS}&playlist=${playlist.join(',')}`
}
