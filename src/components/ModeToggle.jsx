export default function ModeToggle({ mode, onChange, size }) {
  return (
    <div className={size === 'sm' ? 'mode-toggle mode-toggle-sm' : 'mode-toggle'}
         role="group" aria-label="Light or dark">
      <button type="button" aria-pressed={mode === 'dark'} onClick={() => onChange('dark')}>Dark</button>
      <button type="button" aria-pressed={mode === 'light'} onClick={() => onChange('light')}>Light</button>
    </div>
  )
}
