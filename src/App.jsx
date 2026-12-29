import { useState, useRef, useCallback, useEffect } from 'react'
import './App.css'
import BackgroundEffects from './components/BackgroundEffects'
import TVFrame from './components/TVFrame'
import { playPowerClick, playChannelSwitch, playStaticBurst, startHum, stopHum } from './utils/sounds'

const videos = [
  { id: 1, title: 'CH 1', videoId: 'tgoUa2wWvAQ' },
  { id: 2, title: 'CH 2', videoId: '4xj7QQ7VKtw' },
  { id: 3, title: 'CH 3', videoId: 'l9kPJrpMsIk' },
  { id: 4, title: 'CH 4', videoId: 'WaOdnWFH_GU' },
  { id: 5, title: 'CH 5', videoId: '4q30XrLNkKw' },
  { id: 6, title: 'CH 6', videoId: '9XQN_0eEFMU' },
  { id: 7, title: 'CH 7', videoId: 'QAPtRER6YGw' },
  { id: 8, title: 'CH 8', videoId: 'NAWOdnuDBBU' },
]

const STATIC_DURATION = 300

function App() {
  const [currentChannel, setCurrentChannel] = useState(1)
  const [isOn, setIsOn] = useState(false)
  const [isSwitching, setIsSwitching] = useState(false)
  const switchTimerRef = useRef(null)

  const currentVideo = videos.find(v => v.id === currentChannel)
  const videoId = currentVideo?.videoId || ''

  const handleChannelChange = useCallback((channelId) => {
    if (!isOn || channelId === currentChannel) return
    clearTimeout(switchTimerRef.current)
    setCurrentChannel(channelId)
    setIsSwitching(true)
    playChannelSwitch()
    playStaticBurst()
    switchTimerRef.current = setTimeout(() => setIsSwitching(false), STATIC_DURATION)
  }, [currentChannel, isOn])

  const togglePower = useCallback(() => {
    clearTimeout(switchTimerRef.current)
    setIsSwitching(false)
    playPowerClick()
    if (!isOn) {
      setIsOn(true)
      startHum()
    } else {
      stopHum()
      setIsOn(false)
    }
  }, [isOn])

  // Keyboard remote: 1-8 picks a channel, left/right surfs, P toggles power
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return

      if (event.key.toLowerCase() === 'p') {
        togglePower()
      } else if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        const step = event.key === 'ArrowRight' ? 1 : -1
        const index = videos.findIndex(v => v.id === currentChannel)
        handleChannelChange(videos[(index + step + videos.length) % videos.length].id)
      } else {
        const video = videos.find(v => String(v.id) === event.key)
        if (video) handleChannelChange(video.id)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentChannel, handleChannelChange, togglePower])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 short:p-4 relative overflow-hidden era-80s-room">
      <BackgroundEffects />
      
      <div className="w-full max-w-[700px] short:max-w-[clamp(500px,calc(133vh-430px),700px)] relative z-10">
        <TVFrame
          isOn={isOn}
          isSwitching={isSwitching}
          videoId={videoId}
          videoTitle={currentVideo?.title}
          videos={videos}
          currentChannel={currentChannel}
          onChannelChange={handleChannelChange}
          onPowerToggle={togglePower}
        />
      </div>
    </div>
  )
}

export default App
