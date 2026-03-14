interface Props {
  value: number
  onChange: (value: number) => void
}

export default function LengthSlider({ value, onChange }: Props) {
  return (
    <div>
      <div className="flex justify-between items-baseline mb-2">
        <span className="text-sm text-gray-300">Comprimento</span>
        <span className="font-mono text-xl font-medium text-white">{value}</span>
      </div>
      <input
        type="range" min="6" max="64" step="1" value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="w-full accent-emerald-500"
      />
    </div>
  )
}