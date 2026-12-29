export default function ChannelDisplay({ currentChannel, isOn }) {
  return (
    <div className={`led ${isOn ? 'led-on' : ''}`} aria-hidden="true">
      {String(currentChannel).padStart(2, '0')}
    </div>
  )
}
