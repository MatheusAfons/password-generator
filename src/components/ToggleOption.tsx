import type { ToggleOptionProps } from '../types'

export default function ToggleOption({ label, sub, state, onToggle }: ToggleOptionProps) {
  return (
    <div className="flex items-center justify-between pt-3 border-t border-gray-700">
      <div>
        <p className="text-sm text-gray-300">{label}</p>
        <p className="text-xs text-gray-600 font-mono mt-0.5">{sub}</p>
      </div>
      <button
        onClick={onToggle}
        className={`w-10 h-5 rounded-full relative transition-colors ${state ? 'bg-emerald-500' : 'bg-gray-600'}`}
      >
        <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${state ? 'left-5' : 'left-0.5'}`} />
      </button>
    </div>
  )
}