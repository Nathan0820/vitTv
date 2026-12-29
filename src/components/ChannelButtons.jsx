export default function ChannelButtons({ channels, currentChannel, isOn, onChannelChange }) {
  return (
    <div className="channel-keys" role="group" aria-label="Channels">
      {channels.map((channel) => (
        <button
          key={channel.id}
          type="button"
          className="key"
          style={{ '--key': channel.color }}
          disabled={!isOn}
          aria-label={`Channel ${channel.id}: ${channel.name}, ${channel.genre}`}
          title={`${channel.name} (${channel.genre})`}
          aria-pressed={isOn && currentChannel === channel.id}
          onClick={() => onChannelChange(channel.id)}
        >
          {channel.id}
        </button>
      ))}
    </div>
  )
}
