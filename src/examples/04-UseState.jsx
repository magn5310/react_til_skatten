// ============================================================
// EKSEMPEL 04 — useState
// ============================================================
// useState er det vigtigste "hook" i React.
// Et hook er en særlig funktion fra React (starter altid med "use").
//
// useState bruges til at gemme data der KAN ÆNDRE SIG over tid.
// Når data ændrer sig, opdaterer React automatisk det der vises.
//
// Syntaks:
//   const [value, setValue] = useState(startValue)
//         ↑              ↑              ↑
//     nuværende     funktion til     hvad den
//     værdi         at ændre den     starter med
// ============================================================

import { useState } from 'react'
import LiveExercise from '../components/LiveExercise'

// ── Eksempel 1: En tæller ────────────────────────────────────
function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div className="flex items-center gap-4">
      <button
        onClick={() => setCount(count - 1)}
        className="w-10 h-10 bg-red-100 text-red-700 rounded-full font-bold text-lg hover:bg-red-200 transition-colors"
      >
        −
      </button>
      <span className="text-3xl font-bold text-gray-800 w-10 text-center">
        {count}
      </span>
      <button
        onClick={() => setCount(count + 1)}
        className="w-10 h-10 bg-green-100 text-green-700 rounded-full font-bold text-lg hover:bg-green-200 transition-colors"
      >
        +
      </button>
      <button
        onClick={() => setCount(0)}
        className="px-3 py-1 text-xs bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
      >
        Nulstil
      </button>
    </div>
  )
}

// ── Eksempel 2: Tekst-input ──────────────────────────────────
function TextInput() {
  const [text, setText] = useState('')

  return (
    <div className="space-y-2">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Skriv noget her..."
        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
      />
      <p className="text-sm text-gray-600">
        Du har skrevet:{' '}
        <strong>{text === '' ? '(ingenting endnu)' : text}</strong>
      </p>
      <p className="text-xs text-gray-400">
        Antal tegn: {text.length}
      </p>
    </div>
  )
}

// ── Eksempel 3: Vis/skjul (boolean state) ────────────────────
function ShowHide() {
  const [showInfo, setShowInfo] = useState(false)

  return (
    <div className="space-y-3">
      <button
        onClick={() => setShowInfo(!showInfo)}
        className="px-4 py-2 bg-indigo-500 text-white text-sm font-semibold rounded-lg hover:bg-indigo-600 transition-colors"
      >
        {showInfo ? 'Skjul info' : 'Vis info'}
      </button>

      {showInfo && (
        <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
          <p className="text-sm text-indigo-700">
            🎉 Voilà! Jeg var gemt, men nu kan du se mig!
          </p>
          <p className="text-xs text-indigo-500 mt-1">
            Vi bruger <code>setShowInfo(!showInfo)</code> til at skifte mellem true og false.
          </p>
        </div>
      )}
    </div>
  )
}

// ── Eksempel 4: State med et objekt ──────────────────────────
function FormExample() {
  const [person, setPerson] = useState({ name: '', email: '' })

  const updateField = (field, value) => {
    setPerson({ ...person, [field]: value })
  }

  return (
    <div className="space-y-3">
      <div>
        <label className="text-xs font-semibold text-gray-600 block mb-1">Navn</label>
        <input
          type="text"
          value={person.name}
          onChange={(e) => updateField('name', e.target.value)}
          placeholder="Dit navn..."
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />
      </div>
      <div>
        <label className="text-xs font-semibold text-gray-600 block mb-1">Email</label>
        <input
          type="email"
          value={person.email}
          onChange={(e) => updateField('email', e.target.value)}
          placeholder="din@email.dk..."
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />
      </div>
      <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
        <p className="text-xs text-gray-500 font-mono">
          person = {JSON.stringify(person, null, 2)}
        </p>
      </div>
    </div>
  )
}

// ── Starter-kode til mini-opgaverne ─────────────────────────

const S_COUNTER = `// Tilføj en "−1" knap til tælleren!
function Counter() {
  const [count, setCount] = useState(0)
  return (
    <div>
      <p>Tæller: {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
      {/* Tilføj en knap der kalder setCount(count - 1) */}
    </div>
  )
}

render(<Counter />)`

const S_TEXT_INPUT = `// Vis teksten med STORE bogstaver!
function UpperCase() {
  const [text, setText] = useState('')
  return (
    <div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Skriv noget..."
      />
      <p>Store bogstaver: {text}</p>
      {/* Ret {text} til {text.toUpperCase()} */}
    </div>
  )
}

render(<UpperCase />)`

const S_TOGGLE = `// Vis en tekst KUN når 'open' er true!
function Toggle() {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <button onClick={() => setOpen(!open)}>
        {open ? 'Luk' : 'Åbn'}
      </button>
      {/* Tilføj: {open && <p>Hej! Jeg er åben! 🎉</p>} */}
    </div>
  )
}

render(<Toggle />)`

const S_SUMMARY = `// Samlet opgave: Lav en LikeButton!
// 1. Vis {likes} i stedet for det hardcodede 0
// 2. Skift 🤍 til ❤️ når likes > 0 (brug ternary)
function LikeButton() {
  const [likes, setLikes] = useState(0)
  return (
    <div>
      <button onClick={() => setLikes(likes + 1)}>
        🤍 Synes godt om
      </button>
      <p>0 synes godt om</p>
    </div>
  )
}

render(<LikeButton />)`

// ── Selve eksempel-siden ─────────────────────────────────────
export default function UseState() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-1">04 · useState</h1>
      <p className="text-gray-500 mb-2 text-sm">
        useState gemmer data der kan ændre sig. Når data ændres, opdaterer React
        siden automatisk! Prøv opgaven under hvert eksempel.
      </p>
      <div className="mb-8 p-3 bg-amber-50 border border-amber-200 rounded-lg">
        <p className="text-xs text-amber-700 font-mono font-semibold">
          const [value, setValue] = useState(startValue)
        </p>
        <p className="text-xs text-amber-600 mt-1">
          Husk: Kald altid <strong>setValue()</strong> for at ændre state —
          aldrig <strong>value = nogetNyt</strong> direkte!
        </p>
      </div>

      {/* ── Eksempel 1 ── */}
      <section className="mb-20">
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
          Tæller (number state)
        </h2>
        <div className="bg-gray-900 text-emerald-400 rounded-lg p-4 font-mono text-xs mb-4 leading-relaxed">
          <pre>{
`import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)  // starter på 0

  return (
    <div>
      <button onClick={() => setCount(count - 1)}>−</button>
      <span>{count}</span>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(0)}>Nulstil</button>
    </div>
  )
}`
          }</pre>
        </div>
        <div className="p-5 bg-gray-50 rounded-lg border border-gray-200">
          <Counter />
        </div>
        <LiveExercise
          starterCode={S_COUNTER}
          scope={{ useState }}
          title="✏️ Prøv det — tæller"
        />
      </section>

      {/* ── Eksempel 2 ── */}
      <section className="mb-20">
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
          Tekst-input (string state)
        </h2>
        <div className="bg-gray-900 text-emerald-400 rounded-lg p-4 font-mono text-xs mb-4 leading-relaxed">
          <pre>{
`function TextInput() {
  const [text, setText] = useState('')  // starter som tom streng

  return (
    <div>
      <input
        type="text"
        value={text}                          // ← bundet til state
        onChange={(e) => setText(e.target.value)} // ← opdaterer state
        placeholder="Skriv noget..."
      />
      <p>Du har skrevet: {text}</p>
    </div>
  )
}`
          }</pre>
        </div>
        <div className="p-5 bg-gray-50 rounded-lg border border-gray-200">
          <TextInput />
        </div>
        <LiveExercise
          starterCode={S_TEXT_INPUT}
          scope={{ useState }}
          title="✏️ Prøv det — tekst-input"
        />
      </section>

      {/* ── Eksempel 3 ── */}
      <section className="mb-20">
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
          Vis/skjul (boolean state)
        </h2>
        <div className="bg-gray-900 text-emerald-400 rounded-lg p-4 font-mono text-xs mb-4 leading-relaxed">
          <pre>{
`function ShowHide() {
  const [showInfo, setShowInfo] = useState(false)  // starter skjult

  return (
    <div>
      <button onClick={() => setShowInfo(!showInfo)}>
        {showInfo ? 'Skjul info' : 'Vis info'}
      </button>

      {/* Kun vist hvis showInfo === true */}
      {showInfo && (
        <div>Jeg var gemt, men nu kan du se mig! 🎉</div>
      )}
    </div>
  )
}`
          }</pre>
        </div>
        <div className="p-5 bg-gray-50 rounded-lg border border-gray-200">
          <ShowHide />
        </div>
        <LiveExercise
          starterCode={S_TOGGLE}
          scope={{ useState }}
          title="✏️ Prøv det — vis/skjul"
        />
      </section>

      {/* ── Eksempel 4 ── */}
      <section className="mb-20">
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
          Objekt i state
        </h2>
        <div className="bg-gray-900 text-emerald-400 rounded-lg p-4 font-mono text-xs mb-4 leading-relaxed">
          <pre>{
`function FormExample() {
  const [person, setPerson] = useState({ name: '', email: '' })

  // Brug spread (...person) for at beholde de andre felter!
  const updateField = (field, value) => {
    setPerson({ ...person, [field]: value })
  }

  return ( <form>...</form> )
}`
          }</pre>
        </div>
        <div className="p-5 bg-gray-50 rounded-lg border border-gray-200">
          <FormExample />
        </div>
      </section>

      <div className="mt-8 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
        <p className="text-sm text-indigo-700 font-semibold">
          ✅ Nu er du klar til Eksempel 05 — Lister & .map()!
        </p>
        <p className="text-xs text-indigo-500 mt-1">
          useState med et array — nemlig en liste af todos — er præcis hvad vi
          skal bruge i din Todo-app!
        </p>
      </div>

      {/* ── Samlet mini-opgave ── */}
      <div className="mt-10 border-t-2 border-dashed border-gray-200 pt-8">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xl">🏆</span>
          <h2 className="text-base font-bold text-gray-700">Samlet mini-opgave</h2>
        </div>
        <p className="text-sm text-gray-600 mb-4">
          Lav en <code className="bg-gray-100 px-1 rounded text-xs">LikeButton</code>-komponent
          der bruger <code className="bg-gray-100 px-1 rounded text-xs">useState</code> til at
          tælle likes. Hjertet skifter fra 🤍 til ❤️ ved det første klik.
        </p>
        <LiveExercise
          starterCode={S_SUMMARY}
          scope={{ useState }}
          title="✏️ Saml det hele!"
        />
      </div>
    </div>
  )
}
