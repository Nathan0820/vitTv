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

export default function TVScreen({ channels, channel, programIndex, isOn, isSwitching, hasBeenOn, onPowerToggle }) {
  const program = channel.programs[programIndex]

  return (
    <div className="bezel">
      <div className="crt">
        {isOn ? (
          <div className="crt-picture">
            {isSwitching ? (
              <div className="static-noise" />
            ) : program ? (
              <iframe
                src={getYouTubeEmbedUrl(channel.programs.map(p => p.videoId), programIndex)}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0 block scale-135"
                title={`${channel.name}: ${program.title}`}
              />
            ) : (
              <NoSignal channels={channels} channel={channel} />
            )}

            {/* The key restarts the fade on each channel */}
            <div key={channel.id} className="osd" aria-hidden="true">
              <p className="text-[clamp(1.5rem,6.5cqw,3.25rem)]">CH {channel.id} {channel.name}</p>
              <p className="text-[clamp(1.125rem,3.8cqw,1.875rem)]">{program ? program.title : 'Off air'}</p>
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
