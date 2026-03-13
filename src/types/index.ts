export interface PasswordOptions {
  length: number
  includeUpper: boolean
  includeNumbers: boolean
  includeSymbols: boolean
}

export interface ToggleOptionProps {
  label: string
  sub: string
  state: boolean
  onToggle: () => void
}