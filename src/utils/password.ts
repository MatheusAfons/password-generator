import type { PasswordOptions } from '../types'

const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz'
const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const NUMBERS   = '0123456789'
const SYMBOLS   = '!@#$%&*?'

export function generatePassword(options: import('../types').PasswordOptions): string {
  const { length, includeUpper, includeNumbers, includeSymbols } = options

  let charset = LOWERCASE
  const guaranteed: string[] = []

  if (includeUpper)   { charset += UPPERCASE; guaranteed.push(UPPERCASE[Math.floor(Math.random() * 26)]) }
  if (includeNumbers) { charset += NUMBERS;   guaranteed.push(NUMBERS[Math.floor(Math.random() * 10)]) }
  if (includeSymbols) { charset += SYMBOLS;   guaranteed.push(SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]) }

  let pwd = guaranteed.join('')
  for (let i = pwd.length; i < length; i++) {
    pwd += charset[Math.floor(Math.random() * charset.length)]
  }

  return pwd.split('').sort(() => Math.random() - 0.5).join('')
}

export function getStrength(pwd: string): number {
  let score = 0
  if (pwd.length >= 12) score++
  if (pwd.length >= 20) score++
  if (/[A-Z]/.test(pwd)) score++
  if (/[0-9]/.test(pwd)) score++
  if (/[^a-zA-Z0-9]/.test(pwd)) score++
  return Math.min(4, score)
}

export const strengthInfo: Record<number, string> = {
  1: 'Fraca', 2: 'Razoável', 3: 'Boa', 4: 'Forte'
}

export const strengthColor: Record<number, string> = {
  1: 'bg-red-500', 2: 'bg-amber-400', 3: 'bg-emerald-400', 4: 'bg-emerald-500'
}