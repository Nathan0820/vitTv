import ChannelDisplay from './ChannelDisplay'
import ChannelButtons from './ChannelButtons'
import PowerButton from './PowerButton'
import TVBrand from './TVBrand'

export default function TVControls({ videos, currentChannel, isOn, onChannelChange, onPowerToggle }) {
  return (
    <div className="relative z-[1] short:grid short:grid-cols-2 short:gap-x-6">
      <ChannelDisplay currentChannel={currentChannel} isOn={isOn} />
      <ChannelButtons 
        videos={videos} 
        currentChannel={currentChannel}
        isOn={isOn}
        onChannelChange={onChannelChange} 
      />
      
      <div className="flex items-center justify-center mt-4 short:mt-0 short:justify-start">
        <PowerButton isOn={isOn} onToggle={onPowerToggle} />
      </div>

      <TVBrand />
    </div>
  )
}

