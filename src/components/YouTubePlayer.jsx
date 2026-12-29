import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { getVideoId, loadYouTubeApi } from '../utils/youtube'

const PLAYER_VARS = { autoplay: 1, controls: 0, disablekb: 1, fs: 0, playsinline: 1, rel: 0 }
// Tuning in lands somewhere in the first minute, as if the show was already on
const MAX_START_SECONDS = 60
const ENDED = 0
const PLAYING = 1
const UNSTARTED = -1

/*
 * One player that stays alive while channels change. A new player per channel would show
 * YouTube's play button every time, and Safari would ask for a click on every channel.
 *
 * onPicture reports 'tuning' (loading), 'playing', 'blocked' (needs a click) or 'failed'.
 */
export default function YouTubePlayer({ programs, programIndex, isOn, onPicture, onProgramChange }) {
  const hostRef = useRef(null)
  const loadedRef = useRef(null)
  const errorsRef = useRef(0)
  const [player, setPlayer] = useState(null)

  // The line-up is run from here, because YouTube's own playlists report false errors
  // when channels change quickly
  const playNext = useEffectEvent((target) => {
    const next = (loadedRef.current.index + 1) % programs.length
    loadedRef.current = { programs, index: next }
    onProgramChange(next)
    onPicture('tuning')
    target.loadVideoById(getVideoId(programs[next].videoId))
  })

  const handleState = useEffectEvent(({ target, data }) => {
    if (!isOn || !loadedRef.current) return

    if (data === PLAYING) {
      errorsRef.current = 0
      onPicture('playing')
    } else if (data === UNSTARTED) {
      onPicture('tuning')
    } else if (data === ENDED) {
      playNext(target)
    }
  })

  // Skip videos that were removed or can't be embedded, and give up once every program has failed
  const handleError = useEffectEvent(({ target }) => {
    if (!isOn || !loadedRef.current) return
    errorsRef.current += 1
    if (errorsRef.current >= programs.length) onPicture('failed')
    else playNext(target)
  })

  const handleBlocked = useEffectEvent(() => onPicture('blocked'))
  const handleLoadFailure = useEffectEvent(() => onPicture('failed'))

  useEffect(() => {
    const host = hostRef.current
    let instance = null
    let isCancelled = false

    loadYouTubeApi().then((YT) => {
      if (isCancelled) return
      // YouTube replaces this element with its iframe, so it is kept out of React's hands
      const target = document.createElement('div')
      host.append(target)
      instance = new YT.Player(target, {
        width: '100%',
        height: '100%',
        playerVars: { ...PLAYER_VARS, origin: window.location.origin },
        events: {
          onReady: () => !isCancelled && setPlayer(instance),
          onStateChange: (event) => handleState(event),
          onError: (event) => handleError(event),
          onAutoplayBlocked: () => handleBlocked(),
        },
      })
    }).catch(() => !isCancelled && handleLoadFailure())

    return () => {
      isCancelled = true
      instance?.destroy()
      host.replaceChildren()
      setPlayer(null)
    }
  }, [])

  useEffect(() => {
    if (!player) return

    if (!isOn || !programs.length) {
      loadedRef.current = null
      player.stopVideo()
      return
    }

    const loaded = loadedRef.current
    if (loaded?.programs === programs && loaded.index === programIndex) return
    loadedRef.current = { programs, index: programIndex }
    errorsRef.current = 0
    const startSeconds = Math.floor(Math.random() * (MAX_START_SECONDS + 1))
    player.loadVideoById(getVideoId(programs[programIndex].videoId), startSeconds)
  }, [player, isOn, programs, programIndex])

  return <div ref={hostRef} className="player" />
}
