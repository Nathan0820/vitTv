export default function PowerButton({ isOn, onToggle }) {
  return (
    <button type="button" className="key power-key" aria-label="Power" aria-pressed={isOn} onClick={onToggle}>
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" aria-hidden="true">
        <path d="M12 3v8" />
        <path d="M7 6.2a8 8 0 1 0 10 0" />
      </svg>
      Power
    </button>
  )
}
