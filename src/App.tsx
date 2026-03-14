import { usePasswordGenerator } from './hooks/usePasswordGenerator'
import PasswordDisplay from './components/PasswordDisplay'
import StrengthBar from './components/StrengthBar'
import LengthSlider from './components/LengthSlider'
import ToggleOption from './components/ToggleOption'

export default function App() {
  const {
    password,
    copied,
    options,
    generate,
    copy,
    setLength,
    toggleUpper,
    toggleNumbers,
    toggleSymbols,
  } = usePasswordGenerator()

  return (
    <div className="min-h-screen w-screen overflow-x-hidden bg-gray-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-gray-900 rounded-2xl p-6 border border-gray-800">

        <p className="text-xs tracking-widest text-gray-500 uppercase mb-6 font-mono">
          Gerador de Senhas
        </p>

        <PasswordDisplay
          password={password}
          copied={copied}
          onCopy={copy}
        />

        <StrengthBar password={password} />

        <div className="bg-gray-800 rounded-xl p-4 mb-4 space-y-4">
          <LengthSlider
            value={options.length}
            onChange={setLength}
          />

          <ToggleOption
            label="Letras maiúsculas"
            sub="A B C … Z"
            state={options.includeUpper}
            onToggle={toggleUpper}
          />

          <ToggleOption
            label="Números"
            sub="0 1 2 … 9"
            state={options.includeNumbers}
            onToggle={toggleNumbers}
          />

          <ToggleOption
            label="Símbolos"
            sub="! @ # $ % & * ?"
            state={options.includeSymbols}
            onToggle={toggleSymbols}
          />
        </div>

        <button
          onClick={generate}
          className="w-full py-3 rounded-xl border border-gray-600 text-sm font-medium text-gray-200 hover:bg-gray-800 transition-colors"
        >
          Gerar nova senha
        </button>

      </div>
    </div>
  )
}