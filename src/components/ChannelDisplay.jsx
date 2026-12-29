export default function ChannelDisplay({ channel, isOn }) {
  return (
    <div className={`led ${isOn ? 'led-on' : ''}`} aria-hidden="true">
      <span className="led-number">{String(channel.id).padStart(2, '0')}</span>
      <span className="led-name">{channel.name}</span>
    </div>
  )
}
