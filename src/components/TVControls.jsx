import ChannelDisplay from './ChannelDisplay'
import ChannelButtons from './ChannelButtons'
import PowerButton from './PowerButton'

export default function TVControls({ channels, channel, isOn, onChannelChange, onPowerToggle }) {
  return (
    <div className="tv-panel">
      <ChannelDisplay channel={channel} isOn={isOn} />
      <PowerButton isOn={isOn} onToggle={onPowerToggle} />
      <ChannelButtons
        channels={channels}
        currentChannel={channel.id}
        isOn={isOn}
        onChannelChange={onChannelChange}
      />
      <div className="speaker" />
    </div>
  )
}
