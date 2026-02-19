import { useState } from 'react'

// Eksempler (disse er allerede udfyldt — brug dem som reference!)
import JSBasics from './examples/01-JSBasics'
import Komponenter from './examples/02-Komponenter'
import Props from './examples/03-Props'
import UseState from './examples/04-UseState'
import Lister from './examples/05-Lister'
import Haendelser from './examples/06-Haendelser'

// Todo-appen (her skal du skrive din kode!)
import TodoApp from './todo/TodoApp'

// -------------------------------------------------------------------
// Dette er navigationsstrukturen for appen.
// Du behøver IKKE at redigere denne fil — start i mappen /todo !
// -------------------------------------------------------------------

const SIDER = [
  {
    gruppe: '📚 Eksempler',
    beskrivelse: 'Læs og forstå disse inden du går i gang',
    emner: [
      { id: 'js-basics',   label: '01 · JavaScript Basics',  Komponent: JSBasics },
      { id: 'components',  label: '02 · Komponenter & JSX',  Komponent: Komponenter },
      { id: 'props',       label: '03 · Props',              Komponent: Props },
      { id: 'usestate',    label: '04 · useState',           Komponent: UseState },
      { id: 'lists',       label: '05 · Lister & .map()',    Komponent: Lister },
      { id: 'events',      label: '06 · Hændelser',          Komponent: Haendelser },
    ],
  },
  {
    gruppe: '✏️ Din opgave',
    beskrivelse: 'Byg din egen Todo-applikation!',
    emner: [
      { id: 'todo', label: '📝 Todo Applikation', Komponent: TodoApp },
    ],
  },
]

export default function App() {
  const [aktivId, setAktivId] = useState('js-basics')

  const aktivEmne = SIDER.flatMap((g) => g.emner).find((e) => e.id === aktivId)
  const { Komponent: AktivKomponent } = aktivEmne

  return (
    <div className="flex h-screen bg-gray-50 font-sans text-gray-800">
      {/* ── Sidebar ── */}
      <aside className="w-64 shrink-0 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-5 border-b border-gray-200">
          <h1 className="text-xl font-bold text-indigo-600">Lær React 🚀</h1>
          <p className="text-xs text-gray-400 mt-1">En guide til dig</p>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-5">
          {SIDER.map((gruppe) => (
            <div key={gruppe.gruppe}>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 px-2">
                {gruppe.gruppe}
              </p>
              <ul className="space-y-0.5">
                {gruppe.emner.map((emne) => (
                  <li key={emne.id}>
                    <button
                      onClick={() => setAktivId(emne.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                        aktivId === emne.id
                          ? 'bg-indigo-50 text-indigo-700 font-semibold'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      {emne.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-200 text-xs text-gray-400 text-center">
          Start med 01 og arbejd dig frem 👆
        </div>
      </aside>

      {/* ── Indholdsområde ── */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-8 py-10">
          <AktivKomponent />
        </div>
      </main>
    </div>
  )
}
