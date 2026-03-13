import { useState, useCallback } from 'react'
import type { PasswordOptions } from '../types'
import { generatePassword } from '../utils/password'

export function usePasswordGenerator() {
  const [password, setPassword] = useState<string>('')
  const [copied, setCopied]     = useState<boolean>(false)
  const [options, setOptions]   = useState<PasswordOptions>({
    length: 16,
    includeUpper: true,
    includeNumbers: true,
    includeSymbols: false,
  })

  const generate = useCallback(() => {
    const pwd = generatePassword(options)
    setPassword(pwd)
  }, [options])

  const copy = useCallback(() => {
    if (!password) return
    navigator.clipboard.writeText(password)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }, [password])

  const setLength = (length: number) =>
    setOptions(prev => ({ ...prev, length }))

  const toggleUpper = () =>
    setOptions(prev => ({ ...prev, includeUpper: !prev.includeUpper }))

  const toggleNumbers = () =>
    setOptions(prev => ({ ...prev, includeNumbers: !prev.includeNumbers }))

  const toggleSymbols = () =>
    setOptions(prev => ({ ...prev, includeSymbols: !prev.includeSymbols }))

  return {
    password,
    copied,
    options,
    generate,
    copy,
    setLength,
    toggleUpper,
    toggleNumbers,
    toggleSymbols,
  }
}