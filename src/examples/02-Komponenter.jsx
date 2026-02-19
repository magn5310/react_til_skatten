// ============================================================
// EKSEMPEL 02 — Komponenter & JSX
// ============================================================
// En React-app er bygget af KOMPONENTER.
// En komponent er bare en JavaScript-funktion der returnerer
// HTML-lignende kode (som vi kalder JSX).
//
// Tænk på komponenter som LEGO-klodser — du bygger mange
// små klodser og sætter dem sammen til én stor app.
// ============================================================

import LiveExercise from '../components/LiveExercise'

// ── En simpel komponent ─────────────────────────────────────
function Welcome() {
  return (
    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
      <h2 className="text-lg font-bold text-blue-800">Hej! Jeg er en komponent 👋</h2>
      <p className="text-blue-600 text-sm mt-1">
        Jeg er en simpel React-komponent uden nogen data udefra.
      </p>
    </div>
  )
}

// ── JSX-regler ──────────────────────────────────────────────
function JSXRules() {
  const color = 'grøn'
  const number = 42

  return (
    <div className="space-y-2">
      <p className="text-sm text-gray-700">
        Vi skriver <code className="bg-gray-100 px-1 rounded">className</code> i
        stedet for <code className="bg-gray-100 px-1 rounded">class</code>
      </p>
      <p className="text-sm text-gray-700">
        Min yndlingsfarve er <strong>{color}</strong> og mit tal er{' '}
        <strong>{number}</strong>. To plus to er <strong>{2 + 2}</strong>.
      </p>
      <p className="text-sm text-gray-700">
        {number > 10 ? '✅ Tallet er over 10' : '❌ Tallet er under 10'}
      </p>
    </div>
  )
}

// ── Genbrug ─────────────────────────────────────────────────
function InfoCard() {
  return (
    <div className="p-3 bg-white border border-gray-200 rounded-lg shadow-sm text-center">
      <div className="text-2xl mb-1">⭐</div>
      <p className="text-sm font-semibold text-gray-700">Jeg er et kort</p>
      <p className="text-xs text-gray-400">Brug mig igen og igen!</p>
    </div>
  )
}

function ThreeCards() {
  return (
    <div className="grid grid-cols-3 gap-3">
      <InfoCard />
      <InfoCard />
      <InfoCard />
    </div>
  )
}

// ── Starter-kode til mini-opgaverne ─────────────────────────

const S_SIMPLE = `// Lav en komponent der viser dit navn!
// En komponent er bare en funktion der returnerer JSX.
function MyName() {
  return <p>Skriv dit navn her</p>
}

render(<MyName />)`

const S_JSX = `// Brug {} til at sætte variabler ind i JSX!
const hobby = 'kodning'
const number = 7

render(
  <div>
    <p>Min hobby er {hobby}</p>
    <p>Mit yndlingstal er {number}</p>
    <p>Dobbelt: {number * 2}</p>
  </div>
)`

const S_REUSE = `// Lav én komponent og brug den 3 gange!
function Star() {
  return <span>⭐ </span>
}

render(
  <div>
    <Star />
    {/* Tilføj to mere! */}
  </div>
)`

const S_SUMMARY = `// Opgave: Lav en FavoriteMovie-komponent der viser:
//   - Filmens titel (som en overskrift)
//   - Årstal, fx "2010"
//   - En kort beskrivelse
// Brug den to gange med to forskellige film!

function FavoriteMovie() {
  return (
    <div>
      <h3>Filmtitel her</h3>
      <p>År: 0000</p>
      <p>En kort beskrivelse af filmen...</p>
    </div>
  )
}

render(
  <div>
    <FavoriteMovie />
    <FavoriteMovie />
  </div>
)`

// ── Selve eksempel-siden ─────────────────────────────────────
export default function Komponenter() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-1">
        02 · Komponenter & JSX
      </h1>
      <p className="text-gray-500 mb-8 text-sm">
        Komponenter er byggestenene i React. Her ser du hvordan de virker —
        og prøv så den lille opgave nedenunder hvert eksempel!
      </p>

      {/* ── Sektion 1 ── */}
      <section className="mb-20">
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
          En simpel komponent
        </h2>
        <div className="bg-gray-900 text-emerald-400 rounded-lg p-4 font-mono text-xs mb-4 leading-relaxed">
          <pre>{
`// En komponent er bare en funktion der returnerer JSX
function Welcome() {
  return (
    <div>
      <h2>Hej! Jeg er en komponent 👋</h2>
      <p>Jeg er en simpel React-komponent uden nogen data udefra.</p>
    </div>
  )
}

// Brug den i JSX sådan her:
<Welcome />`
          }</pre>
        </div>
        <p className="text-xs text-gray-400 mb-3 font-semibold uppercase tracking-wider">Resultat:</p>
        <Welcome />
        <LiveExercise starterCode={S_SIMPLE} title="✏️ Prøv det — lav din egen komponent" />
      </section>

      {/* ── Sektion 2 ── */}
      <section className="mb-20">
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
          JavaScript inde i JSX — brug {'{  }'}
        </h2>
        <div className="bg-gray-900 text-emerald-400 rounded-lg p-4 font-mono text-xs mb-4 leading-relaxed">
          <pre>{
`function JSXRules() {
  const color = 'grøn'
  const number = 42

  return (
    <div>
      {/* Vigtig regel: skriv 'className' i JSX, ikke 'class' */}
      <p>Vi skriver className i stedet for class</p>

      {/* Sæt variabler ind med {} */}
      <p>Min yndlingsfarve er {color} og mit tal er {number}. To plus to er {2 + 2}.</p>

      {/* Ternary operator i JSX */}
      <p>{number > 10 ? '✅ Tallet er over 10' : '❌ Under 10'}</p>
    </div>
  )
}`
          }</pre>
        </div>
        <p className="text-xs text-gray-400 mb-3 font-semibold uppercase tracking-wider">Resultat:</p>
        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
          <JSXRules />
        </div>
        <LiveExercise starterCode={S_JSX} title="✏️ Prøv det — JavaScript i JSX" />
      </section>

      {/* ── Sektion 3 ── */}
      <section className="mb-20">
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
          Genbrug komponenter
        </h2>
        <div className="bg-gray-900 text-emerald-400 rounded-lg p-4 font-mono text-xs mb-4 leading-relaxed">
          <pre>{
`// Én komponent defineret...
function InfoCard() {
  return (
    <div className="p-3 border rounded text-center">
      <div>⭐</div>
      <p>Jeg er et kort</p>
    </div>
  )
}

// ...brugt tre gange!
function ThreeCards() {
  return (
    <div className="grid grid-cols-3 gap-3">
      <InfoCard />
      <InfoCard />
      <InfoCard />
    </div>
  )
}`
          }</pre>
        </div>
        <p className="text-xs text-gray-400 mb-3 font-semibold uppercase tracking-wider">Resultat:</p>
        <ThreeCards />
        <LiveExercise starterCode={S_REUSE} title="✏️ Prøv det — genbrug en komponent" />
      </section>

      <div className="mt-8 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
        <p className="text-sm text-indigo-700 font-semibold">
          ✅ Nu er du klar til Eksempel 03 — Props!
        </p>
        <p className="text-xs text-indigo-500 mt-1">
          Props er måden vi sender data IND i en komponent på — ligesom funktionsparametre.
        </p>
      </div>

      {/* ── Samlet mini-opgave ── */}
      <div className="mt-10 border-t-2 border-dashed border-gray-200 pt-8">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xl">🏆</span>
          <h2 className="text-base font-bold text-gray-700">Samlet mini-opgave</h2>
        </div>
        <p className="text-sm text-gray-600 mb-4">
          Lav en <code className="bg-gray-100 px-1 rounded text-xs">FavoriteMovie</code>-komponent
          der viser en film med titel, årstal og beskrivelse. Brug den to gange med to
          forskellige film.
        </p>
        <LiveExercise starterCode={S_SUMMARY} title="✏️ Saml det hele!" />
      </div>
    </div>
  )
}
