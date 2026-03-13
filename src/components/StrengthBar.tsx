import { getStrength, strengthInfo, strengthColor } from '../utils/password'

interface Props {
  password: string
}

export default function StrengthBar({ password }: Props) {
  const strength = password ? getStrength(password) : 0

  return (
    <>
      <div className="flex gap-1 mb-1">
        {[1, 2, 3, 4].map(i => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-all duration-300 ${i <= strength ? strengthColor[strength] : 'bg-gray-700'}`}
          />
        ))}
      </div>
      <p className="text-xs text-right text-gray-500 mb-5 font-mono">
        {strengthInfo[strength] ?? '—'}
      </p>
    </>
  )
}