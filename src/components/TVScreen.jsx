import YouTubePlayer from './YouTubePlayer'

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

export default function TVScreen({
  channels, channel, programIndex, isOn, isSwitching, hasBeenOn, picture,
  onPicture, onProgramChange, onPowerToggle,
}) {
  const program = channel.programs[programIndex]
  const isOffAir = !program || picture === 'failed'

  return (
    <div className="bezel">
      <div className="crt">
        {/* Stays mounted once used, even when the TV is off, so the player is kept */}
        {hasBeenOn && (
          <div className={isOn ? 'crt-picture' : 'crt-standby'}>
            <YouTubePlayer
              programs={channel.programs}
              programIndex={programIndex}
              isOn={isOn}
              onPicture={onPicture}
              onProgramChange={onProgramChange}
            />

            {isOn && (
              <>
                {isSwitching || (picture === 'tuning' && !isOffAir) ? (
                  <div className="static-noise" />
                ) : isOffAir && (
                  <NoSignal channels={channels} channel={channel} />
                )}

                {/* The key restarts the fade on each program */}
                <div key={`${channel.id}-${programIndex}`} className="osd" aria-hidden="true">
                  <p className="text-[clamp(1.5rem,6.5cqw,3.25rem)]">CH {channel.id} {channel.name}</p>
                  <p className="text-[clamp(1.125rem,3.8cqw,1.875rem)]">{program ? program.title : 'Off air'}</p>
                </div>
              </>
            )}
          </div>
        )}

        {!isOn && (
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
