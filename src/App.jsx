import { useState, useRef, useCallback, useEffect } from 'react'
import './App.css'
import TVFrame from './components/TVFrame'
import KeyHints from './components/KeyHints'
import { channels } from './channels'
import { playPowerClick, playChannelSwitch, playStaticBurst, startHum, stopHum } from './utils/sounds'

const STATIC_DURATION = 300

function App() {
  const [currentChannel, setCurrentChannel] = useState(1)
  const [isOn, setIsOn] = useState(false)
  const [isSwitching, setIsSwitching] = useState(false)
  const [hasBeenOn, setHasBeenOn] = useState(false)
  const switchTimerRef = useRef(null)

  const channel = channels.find(c => c.id === currentChannel)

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
      setHasBeenOn(true)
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
        const index = channels.findIndex(c => c.id === currentChannel)
        handleChannelChange(channels[(index + step + channels.length) % channels.length].id)
      } else {
        const match = channels.find(c => String(c.id) === event.key)
        if (match) handleChannelChange(match.id)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentChannel, handleChannelChange, togglePower])

  return (
    <main className="room">
      <h1 className="sr-only">vitTV</h1>
      <TVFrame
        channels={channels}
        channel={channel}
        isOn={isOn}
        isSwitching={isSwitching}
        hasBeenOn={hasBeenOn}
        onChannelChange={handleChannelChange}
        onPowerToggle={togglePower}
      />
      <div className="shelf">
        <KeyHints />
      </div>
      <p role="status" className="sr-only">
        {isOn ? `Channel ${channel.id}: ${channel.name}` : 'TV is off'}
      </p>
    </main>
  )
}

export default App
