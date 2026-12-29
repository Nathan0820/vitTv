import TVScreen from './TVScreen'
import TVControls from './TVControls'
import TVBrand from './TVBrand'

export default function TVFrame({
  channels, channel, programIndex, isOn, isSwitching, hasBeenOn, picture,
  onPicture, onProgramChange, onChannelChange, onPowerToggle,
}) {
  return (
    <div className="tv" style={{ '--channel': channel.color }}>
      {/* Light from the screen, tinted by the channel, falling on the wall behind */}
      <div className={`tv-light ${isOn ? 'opacity-100' : 'opacity-0'}`} />

      <div className="tv-cabinet">
        <TVScreen
          channels={channels}
          channel={channel}
          programIndex={programIndex}
          isOn={isOn}
          isSwitching={isSwitching}
          hasBeenOn={hasBeenOn}
          picture={picture}
          onPicture={onPicture}
          onProgramChange={onProgramChange}
          onPowerToggle={onPowerToggle}
        />
        <TVControls
          channels={channels}
          channel={channel}
          isOn={isOn}
          onChannelChange={onChannelChange}
          onPowerToggle={onPowerToggle}
        />
        <TVBrand />
      </div>
      <div className="tv-feet" />
    </div>
  )
}
