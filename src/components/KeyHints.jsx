// Hidden on touch devices, which have no keyboard to use them with
export default function KeyHints() {
  return (
    <p className="key-hints">
      <span><kbd>P</kbd> Power</span>
      <span><kbd>1</kbd> to <kbd>8</kbd> Channel</span>
      <span><kbd>←</kbd> <kbd>→</kbd> Surf</span>
    </p>
  )
}
