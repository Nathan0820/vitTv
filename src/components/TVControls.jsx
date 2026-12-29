import ChannelDisplay from './ChannelDisplay'
import ChannelButtons from './ChannelButtons'
import PowerButton from './PowerButton'

export default function TVControls({ channels, currentChannel, isOn, onChannelChange, onPowerToggle }) {
  return (
    <div className="tv-panel">
      <ChannelDisplay currentChannel={currentChannel} isOn={isOn} />
      <PowerButton isOn={isOn} onToggle={onPowerToggle} />
      <ChannelButtons
        channels={channels}
        currentChannel={currentChannel}
        isOn={isOn}
        onChannelChange={onChannelChange}
      />
      <div className="speaker" />
    </div>
  )
}
