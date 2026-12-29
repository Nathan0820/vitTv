import { useState, useRef, useCallback, useEffect } from 'react'
import './App.css'
import TVFrame from './components/TVFrame'
import KeyHints from './components/KeyHints'
import { channels } from './channels'
import { playPowerClick, playChannelSwitch, playStaticBurst, startHum, stopHum } from './utils/sounds'

const STATIC_DURATION = 300
// How long after one digit a second one still counts as part of the same number
const DIGIT_WINDOW = 1000

function App() {
  const [currentChannel, setCurrentChannel] = useState(1)
  // How many times each channel has been left, so every visit starts its next program
  const [visits, setVisits] = useState({})
  const [isOn, setIsOn] = useState(false)
  const [isSwitching, setIsSwitching] = useState(false)
  const [hasBeenOn, setHasBeenOn] = useState(false)
  const switchTimerRef = useRef(null)
  const typedRef = useRef({ digits: '', time: 0 })

  const channel = channels.find(c => c.id === currentChannel)
  const programIndex = (visits[currentChannel] ?? 0) % (channel.programs.length || 1)

  const handleChannelChange = useCallback((channelId) => {
    if (!isOn || channelId === currentChannel) return
    clearTimeout(switchTimerRef.current)
    setVisits(v => ({ ...v, [currentChannel]: (v[currentChannel] ?? 0) + 1 }))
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

  // Keyboard remote: digits pick a channel (1 then 2 for channel 12), left/right surfs, P toggles power
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return

      if (event.key.toLowerCase() === 'p') {
        togglePower()
      } else if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        const step = event.key === 'ArrowRight' ? 1 : -1
        const index = channels.findIndex(c => c.id === currentChannel)
        handleChannelChange(channels[(index + step + channels.length) % channels.length].id)
      } else if (/^\d$/.test(event.key)) {
        const { digits, time } = typedRef.current
        const findChannel = (number) => channels.find(c => String(c.id) === number)
        const combined = event.timeStamp - time < DIGIT_WINDOW ? digits + event.key : event.key
        const number = findChannel(combined) ? combined : event.key
        typedRef.current = { digits: number, time: event.timeStamp }

        const match = findChannel(number)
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
        programIndex={programIndex}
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
        {isOn ? `Channel ${channel.id}: ${channel.name}, ${channel.genre}` : 'TV is off'}
      </p>
    </main>
  )
}

export default App
