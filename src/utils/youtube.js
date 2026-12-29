let apiPromise = null

// Loads YouTube's player API once. It lets one player change videos and tell us when it is really playing.
export function loadYouTubeApi() {
  apiPromise ??= new Promise((resolve, reject) => {
    window.onYouTubeIframeAPIReady = () => resolve(window.YT)
    const script = document.createElement('script')
    script.src = 'https://www.youtube.com/iframe_api'
    script.onerror = () => {
      apiPromise = null
      script.remove()
      reject(new Error('Could not load the YouTube player'))
    }
    document.head.append(script)
  })
  return apiPromise
}

// Accepts a YouTube video ID or a full YouTube URL
export const getVideoId = (idOrUrl) => {
  const match = idOrUrl.match(/(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?/\s]{11})/)
  return match ? match[1] : idOrUrl
}
