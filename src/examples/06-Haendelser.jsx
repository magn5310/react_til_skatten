// ============================================================
// EKSEMPEL 06 — Hændelser (Events)
// ============================================================
// Hændelser er det der sker når brugeren gør noget:
// klikker, skriver, sender en formular, holder musen over noget, osv.
//
// I React ligner hændelser HTML's onclick/onchange, men:
//   HTML:   onclick="myFunction()"
//   React:  onClick={myFunction}
//
// Navnene er camelCase: onClick, onChange, onSubmit, onMouseOver, osv.
// Funktionen gives som en REFERENCE (uden parenteser), medmindre
// vi bruger en arrow function til at sende argumenter med.
// ============================================================

import { useState } from 'react'
import LiveExercise from '../components/LiveExercise'

// ── Eksempel 1: onClick ──────────────────────────────────────
function ClickExample() {
  const [message, setMessage] = useState('(klik på en knap)')

  const handleClick = () => {
    setMessage('Du klikkede på den blå knap! 🎉')
  }

  return (
    <div className="space-y-3">
      <button
        onClick={handleClick}
        className="px-4 py-2 bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-600 transition-colors"
      >
        Klik mig (blå)
      </button>

      <button
        onClick={() => setMessage('Du klikkede på den grønne knap! 🟢')}
        className="px-4 py-2 bg-green-500 text-white text-sm rounded-lg hover:bg-green-600 transition-colors"
      >
        Klik mig (grøn)
      </button>

      <p className="text-sm text-gray-700 p-3 bg-gray-50 rounded-lg border border-gray-200">
        {message}
      </p>
    </div>
  )
}

// ── Eksempel 2: onChange med inputfelt ───────────────────────
function InputExample() {
  const [value, setValue] = useState('')

  return (
    <div className="space-y-3">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Skriv her..."
        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
      />

      {value && (
        <p className="text-sm text-gray-700">
          Du har skrevet: <strong>&quot;{value}&quot;</strong>
        </p>
      )}
    </div>
  )
}

// ── Eksempel 3: onSubmit med formular ────────────────────────
function FormExample() {
  const [inputText, setInputText] = useState('')
  const [submitted, setSubmitted] = useState([])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (inputText.trim() === '') return
    setSubmitted([...submitted, inputText])
    setInputText('')
  }

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Tilføj et punkt..."
          className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-indigo-500 text-white text-sm font-semibold rounded-lg hover:bg-indigo-600 transition-colors"
        >
          Tilføj
        </button>
      </form>

      {submitted.length > 0 && (
        <ul className="space-y-1">
          {submitted.map((item, index) => (
            <li
              key={index}
              className="flex items-center gap-2 p-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700"
            >
              <span className="text-indigo-400">✓</span>
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

// ── Eksempel 4: Hændelsesdata / event-objektet ───────────────
function EventObject() {
  const [info, setInfo] = useState(null)

  const handleInput = (e) => {
    setInfo({
      value: e.target.value,
      type: e.target.type,
      charCount: e.target.value.length,
    })
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      alert('Du trykkede Enter!')
    }
  }

  return (
    <div className="space-y-3">
      <input
        type="text"
        onChange={handleInput}
        onKeyDown={handleKeyDown}
        placeholder="Skriv noget (prøv Enter)..."
        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
      />
      {info && (
        <div className="p-3 bg-gray-50 rounded-lg border border-gray-200 font-mono text-xs text-gray-600 space-y-1">
          <p>e.target.value: &quot;{info.value}&quot;</p>
          <p>e.target.type: &quot;{info.type}&quot;</p>
          <p>Antal tegn: {info.charCount}</p>
        </div>
      )}
    </div>
  )
}

// ── Starter-kode til mini-opgaverne ─────────────────────────

const S_CLICK = `// Tilføj en "Rød" knap der sætter farven til 'rød'!
function ColorButton() {
  const [color, setColor] = useState('grå')
  return (
    <div>
      <p>Nuværende farve: {color}</p>
      <button onClick={() => setColor('blå')}>Blå</button>
      {/* Tilføj en knap der kalder setColor('rød') */}
    </div>
  )
}

render(<ColorButton />)`

const S_CHANGE = `// Vis antal tegn i stedet for det hardcodede 0!
function CharCount() {
  const [text, setText] = useState('')
  return (
    <div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Skriv noget..."
      />
      <p>0 tegn</p>   {/* ← ret 0 til {text.length} */}
    </div>
  )
}

render(<CharCount />)`

const S_SUBMIT = `// Tilføj navne til listen med onSubmit!
function NameList() {
  const [input, setInput] = useState('')
  const [names, setNames] = useState([])

  const handleSubmit = (e) => {
    e.preventDefault()
    // Tilføj disse to linjer:
    // setNames([...names, input])
    // setInput('')
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Navn..." />
        <button type="submit">Tilføj</button>
      </form>
      <ul>{names.map((n) => <li key={n}>{n}</li>)}</ul>
    </div>
  )
}

render(<NameList />)`

const S_SUMMARY = `// Samlet opgave: Vis teksten BAGLÆNS!
// Tip: text.split('').reverse().join('')
function ReverseText() {
  const [text, setText] = useState('')
  return (
    <div>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Skriv noget her..."
      />
      <p>Baglæns: {text}</p>
      {/* Ret {text} til {text.split('').reverse().join('')} */}
    </div>
  )
}

render(<ReverseText />)`

// ── Selve eksempel-siden ─────────────────────────────────────
export default function Haendelser() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-1">06 · Hændelser</h1>
      <p className="text-gray-500 mb-2 text-sm">
        Hændelser er React&apos;s måde at reagere på brugerinteraktion: klik, tastetryk, formularer.
        Prøv opgaven under hvert eksempel!
      </p>
      <div className="mb-8 p-3 bg-amber-50 border border-amber-200 rounded-lg">
        <p className="text-xs text-amber-700 font-semibold">
          onClick vs onclick — bemærk camelCase!
        </p>
        <p className="text-xs text-amber-600 mt-1">
          React bruger camelCase: <code className="bg-amber-100 px-1 rounded">onClick</code>,{' '}
          <code className="bg-amber-100 px-1 rounded">onChange</code>,{' '}
          <code className="bg-amber-100 px-1 rounded">onSubmit</code>,{' '}
          <code className="bg-amber-100 px-1 rounded">onKeyDown</code>, osv.
        </p>
      </div>

      {/* ── Eksempel 1 ── */}
      <section className="mb-20">
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
          onClick
        </h2>
        <div className="bg-gray-900 text-emerald-400 rounded-lg p-4 font-mono text-xs mb-4 leading-relaxed">
          <pre>{
`// VIGTIGT: Giv funktionen som REFERENCE, ikke kald:
<button onClick={handleClick}>Klik</button>  ✅
<button onClick={handleClick()}>Klik</button> ❌ (kalder funktionen med det samme!)

// Brug arrow function hvis du vil sende data med:
<button onClick={() => setMessage('Hej!')}>Klik</button>  ✅`
          }</pre>
        </div>
        <div className="p-5 bg-gray-50 rounded-lg border border-gray-200">
          <ClickExample />
        </div>
        <LiveExercise
          starterCode={S_CLICK}
          scope={{ useState }}
          title="✏️ Prøv det — onClick"
        />
      </section>

      {/* ── Eksempel 2 ── */}
      <section className="mb-20">
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
          onChange (inputfelt)
        </h2>
        <div className="bg-gray-900 text-emerald-400 rounded-lg p-4 font-mono text-xs mb-4 leading-relaxed">
          <pre>{
`function InputExample() {
  const [value, setValue] = useState('')

  return (
    <input
      type="text"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      //         ↑ event-objekt
      //                ↑ selve inputfeltet
      //                        ↑ teksten i feltet
    />
  )
}`
          }</pre>
        </div>
        <div className="p-5 bg-gray-50 rounded-lg border border-gray-200">
          <InputExample />
        </div>
        <LiveExercise
          starterCode={S_CHANGE}
          scope={{ useState }}
          title="✏️ Prøv det — onChange"
        />
      </section>

      {/* ── Eksempel 3 ── */}
      <section className="mb-20">
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
          onSubmit (formular)
        </h2>
        <div className="bg-gray-900 text-emerald-400 rounded-lg p-4 font-mono text-xs mb-4 leading-relaxed">
          <pre>{
`function FormExample() {
  const handleSubmit = (e) => {
    e.preventDefault()  // ← ALTID! Stopper side-genindlæsning

    // Gør noget med data her...
    setSubmitted([...submitted, inputText])
    setInputText('')  // ryd feltet
  }

  return (
    <form onSubmit={handleSubmit}>
      <input ... />
      <button type="submit">Tilføj</button>
    </form>
  )
}`
          }</pre>
        </div>
        <div className="p-5 bg-gray-50 rounded-lg border border-gray-200">
          <FormExample />
        </div>
        <p className="text-xs text-gray-400 mt-2">
          💡 Prøv at trykke Enter i feltet — det virker også!
        </p>
        <LiveExercise
          starterCode={S_SUBMIT}
          scope={{ useState }}
          title="✏️ Prøv det — onSubmit"
        />
      </section>

      {/* ── Eksempel 4 ── */}
      <section className="mb-20">
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
          Event-objektet (e)
        </h2>
        <div className="bg-gray-900 text-emerald-400 rounded-lg p-4 font-mono text-xs mb-4 leading-relaxed">
          <pre>{
`// Event-objektet 'e' indeholder masser af nyttige ting:
const handleInput = (e) => {
  console.log(e.target.value)   // teksten i feltet
  console.log(e.target.type)    // "text", "checkbox", osv.
  console.log(e.key)            // "Enter", "a", "Backspace", osv.
}

// Lyt på specifikke taster:
const handleKeyDown = (e) => {
  if (e.key === 'Enter') {
    // gør noget!
  }
}`
          }</pre>
        </div>
        <div className="p-5 bg-gray-50 rounded-lg border border-gray-200">
          <EventObject />
        </div>
      </section>

      <div className="mt-8 p-4 bg-green-50 rounded-xl border border-green-200">
        <p className="text-sm text-green-700 font-semibold">
          🎉 Du har nu gennemgået alle eksemplerne!
        </p>
        <p className="text-xs text-green-600 mt-1">
          Gå til <strong>📝 Todo Applikation</strong> i menuen og brug alt hvad du har lært
          til at bygge din første rigtige React-app!
        </p>
      </div>

      {/* ── Samlet mini-opgave ── */}
      <div className="mt-10 border-t-2 border-dashed border-gray-200 pt-8">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xl">🏆</span>
          <h2 className="text-base font-bold text-gray-700">Samlet mini-opgave</h2>
        </div>
        <p className="text-sm text-gray-600 mb-4">
          Lav en <code className="bg-gray-100 px-1 rounded text-xs">ReverseText</code>-komponent
          med et inputfelt der viser den indtastede tekst baglæns i realtid.
          Brug <code className="bg-gray-100 px-1 rounded text-xs">text.split('').reverse().join('')</code>.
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
