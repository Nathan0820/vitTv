import { getYouTubeEmbedUrl } from '../utils/youtube'

function NoSignal({ channels, channel }) {
  return (
    <div className="test-card">
      <div className="flex flex-1">
        {channels.map((c) => (
          <div key={c.id} className="flex-1" style={{ background: c.color }} />
        ))}
      </div>
      <div className="test-card-caption">
        <p className="text-[clamp(1.75rem,6cqw,3.25rem)]">No signal</p>
        <p className="text-[clamp(1.125rem,3cqw,1.625rem)]">Channel {channel.id} is off air. Try another one.</p>
      </div>
    </div>
  )
}

export default function TVScreen({ channels, channel, isOn, isSwitching, hasBeenOn, onPowerToggle }) {
  return (
    <div className="bezel">
      <div className="crt">
        {isOn ? (
          <div className="crt-picture">
            {isSwitching ? (
              <div className="static-noise" />
            ) : channel.videoId ? (
              <iframe
                src={getYouTubeEmbedUrl(channel.videoId)}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0 block scale-135"
                title={`Channel ${channel.id}: ${channel.name}`}
              />
            ) : (
              <NoSignal channels={channels} channel={channel} />
            )}

            {/* The key restarts the fade on each channel */}
            <div key={channel.id} className="osd" aria-hidden="true">
              <p className="text-[clamp(1.75rem,7cqw,3.5rem)]">CH {channel.id}</p>
              <p className="text-[clamp(1.25rem,4.2cqw,2.125rem)]">{channel.name}</p>
            </div>
          </div>
        ) : (
          // A bigger target for the power button, which keyboard and screen reader users already have
          <div className="crt-off" onClick={onPowerToggle}>
            {hasBeenOn && <div className="crt-collapse" />}
            <p className="crt-hint" aria-hidden="true">Press to switch on</p>
          </div>
        )}
        <div className="crt-glass" />
      </div>
    </div>
  )
}
