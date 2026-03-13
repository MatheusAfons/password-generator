interface Props {
  password: string
  copied: boolean
  onCopy: () => void
}

export default function PasswordDisplay({ password, copied, onCopy }: Props) {
  return (
    <div className="bg-gray-800 rounded-xl p-4 flex items-center gap-3 mb-3 min-h-[68px]">
      <span className={`flex-1 font-mono text-sm break-all leading-relaxed ${password ? 'text-white' : 'text-gray-600'}`}>
        {password || 'clique em gerar senha'}
      </span>
      <button
        onClick={onCopy}
        className={`shrink-0 w-9 h-9 rounded-lg border flex items-center justify-center transition-colors ${copied ? 'border-emerald-500 text-emerald-400' : 'border-gray-600 text-gray-400 hover:border-gray-400'}`}
      >
        {copied ? '✓' : '⎘'}
      </button>
    </div>
  )
}