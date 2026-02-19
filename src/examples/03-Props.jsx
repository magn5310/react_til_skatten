// ============================================================
// EKSEMPEL 03 — Props
// ============================================================
// Props er den måde vi sender DATA ind i en komponent på.
// Tænk på det som funktionsparametre — du kalder en komponent
// og giver den de oplysninger den skal bruge.
//
// Uden props: <Welcome />              — altid den samme
// Med props:  <Welcome name="Clara" /> — tilpasset til Clara
// ============================================================

import LiveExercise from '../components/LiveExercise'

// ── En komponent UDEN props (statisk) ───────────────────────
function WelcomeNoProps() {
  return <p className="text-gray-700">Hej, Verden!</p>
}

// ── En komponent MED props ───────────────────────────────────
function Welcome({ name }) {
  return <p className="text-gray-700">Hej, {name}!</p>
}

// ── Komponent med flere props ────────────────────────────────
function ProfileCard({ name, age, city, emoji }) {
  return (
    <div className="flex items-center gap-4 p-4 bg-white border border-gray-200 rounded-xl shadow-sm">
      <div className="text-4xl">{emoji}</div>
      <div>
        <p className="font-bold text-gray-800">{name}</p>
        <p className="text-sm text-gray-500">
          {age} år · {city}
        </p>
      </div>
    </div>
  )
}

// ── Standard-værdier med default parameters ──────────────────
function Button({ text = 'Klik mig', color = 'indigo' }) {
  const colorClasses = {
    indigo: 'bg-indigo-500 hover:bg-indigo-600',
    green: 'bg-green-500 hover:bg-green-600',
    red: 'bg-red-500 hover:bg-red-600',
  }

  return (
    <button
      className={`px-4 py-2 text-white text-sm font-semibold rounded-lg transition-colors ${colorClasses[color]}`}
    >
      {text}
    </button>
  )
}

// ── Children — indhold imellem tags ─────────────────────────
function Card({ title, children }) {
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
      <div className="bg-gray-50 border-b border-gray-200 px-4 py-2">
        <h3 className="font-semibold text-gray-700 text-sm">{title}</h3>
      </div>
      <div className="p-4">{children}</div>
    </div>
  )
}

// ── Starter-kode til mini-opgaverne ─────────────────────────

const S_PROPS_INTRO = `// Brug {name} til at vise det rigtige navn!
function Greeting({ name }) {
  return <p>Hej, ???!</p>   // ← erstat ??? med {name}
}

render(
  <div>
    <Greeting name="Clara" />
    <Greeting name="Lars" />
    <Greeting name="Sofie" />
  </div>
)`

const S_MULTIPLE_PROPS = `// Vis alle tre props i din komponent!
function AnimalCard({ name, sound, emoji }) {
  return (
    <div>
      <p>??? siger ???</p>   // ← brug {emoji}, {name}, {sound}
    </div>
  )
}

render(
  <div>
    <AnimalCard name="Kat"  sound="Miav" emoji="🐱" />
    <AnimalCard name="Hund" sound="Vov"  emoji="🐶" />
    <AnimalCard name="Ko"   sound="Muh"  emoji="🐮" />
  </div>
)`

const S_DEFAULT = `// Button bruger 'Klik mig' hvis text ikke gives med
function Button({ text = 'Klik mig' }) {
  return <button>{text}</button>
}

render(
  <div>
    <Button />                 {/* bruger standard-tekst */}
    <Button text="Gem" />
    <Button text="Annuller" />
  </div>
)`

const S_CHILDREN = `// Alt mellem <Box> og </Box> bliver 'children'!
function Box({ children }) {
  return (
    <div style={{border: '2px solid #6366f1', padding: '12px', borderRadius: '8px', marginBottom: '8px'}}>
      {children}
    </div>
  )
}

render(
  <div>
    <Box>
      <p>Jeg er inde i boksen! 📦</p>
    </Box>
    <Box>
      <p>Jeg er en anden boks!</p>
      <p>Med to linjer tekst.</p>
    </Box>
  </div>
)`

const S_SUMMARY = `// Samlet opgave: Lav RecipeCard der viser name, time og emoji!
function RecipeCard({ name, time, emoji }) {
  return (
    <div>
      <p>Opskrift: ???</p>   // ← brug {emoji}, {name}, {time}
    </div>
  )
}

render(
  <div>
    <RecipeCard name="Pasta"    time={20} emoji="🍝" />
    <RecipeCard name="Pizza"    time={30} emoji="🍕" />
    <RecipeCard name="Grøntsagssuppe" time={45} emoji="🍜" />
  </div>
)`

// ── Selve eksempel-siden ─────────────────────────────────────
export default function Props() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-1">03 · Props</h1>
      <p className="text-gray-500 mb-8 text-sm">
        Props gør komponenter fleksible — send data ind og tilpas dem til dit behov.
        Prøv opgaven under hvert eksempel!
      </p>

      {/* ── Sektion 1 ── */}
      <section className="mb-20">
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
          Uden props vs. med props
        </h2>
        <div className="bg-gray-900 text-emerald-400 rounded-lg p-4 font-mono text-xs mb-4 leading-relaxed">
          <pre>{
`// UDEN props — altid den samme:
function WelcomeNoProps() {
  return <p>Hej, Verden!</p>
}

// MED props — tilpasset!
function Welcome({ name }) {
  return <p>Hej, {name}!</p>
}

// Bruges sådan:
<Welcome name="Clara" />
<Welcome name="Lars" />
<Welcome name="Sofie" />`
          }</pre>
        </div>
        <p className="text-xs text-gray-400 mb-3 font-semibold uppercase tracking-wider">Resultat:</p>
        <div className="space-y-1 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <WelcomeNoProps />
          <Welcome name="Clara" />
          <Welcome name="Lars" />
          <Welcome name="Sofie" />
        </div>
        <LiveExercise starterCode={S_PROPS_INTRO} title="✏️ Prøv det — brug en prop" />
      </section>

      {/* ── Sektion 2 ── */}
      <section className="mb-20">
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
          Flere props
        </h2>
        <div className="bg-gray-900 text-emerald-400 rounded-lg p-4 font-mono text-xs mb-4 leading-relaxed">
          <pre>{
`function ProfileCard({ name, age, city, emoji }) {
  return (
    <div className="flex items-center gap-4 p-4 border rounded-xl">
      <div className="text-4xl">{emoji}</div>
      <div>
        <p className="font-bold">{name}</p>
        <p className="text-sm text-gray-500">{age} år · {city}</p>
      </div>
    </div>
  )
}

// Brug den med forskellige data:
<ProfileCard name="Clara" age={23} city="København" emoji="👩‍🎨" />
<ProfileCard name="Lars"  age={28} city="Aarhus"    emoji="👨‍💻" />`
          }</pre>
        </div>
        <p className="text-xs text-gray-400 mb-3 font-semibold uppercase tracking-wider">Resultat:</p>
        <div className="space-y-3">
          <ProfileCard name="Clara" age={23} city="København" emoji="👩‍🎨" />
          <ProfileCard name="Lars" age={28} city="Aarhus" emoji="👨‍💻" />
          <ProfileCard name="Sofie" age={31} city="Odense" emoji="👩‍🏫" />
        </div>
        <LiveExercise starterCode={S_MULTIPLE_PROPS} title="✏️ Prøv det — flere props" />
      </section>

      {/* ── Sektion 3 ── */}
      <section className="mb-20">
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
          Standard-værdier (default props)
        </h2>
        <div className="bg-gray-900 text-emerald-400 rounded-lg p-4 font-mono text-xs mb-4 leading-relaxed">
          <pre>{
`// Brug = i destructuring til at give standard-værdier:
function Button({ text = 'Klik mig', color = 'indigo' }) {
  return (
    <button className={\`bg-\${color}-500 ...\`}>
      {text}
    </button>
  )
}

<Button />                             // bruger standard-værdier
<Button text="Gem" color="green" />
<Button text="Slet" color="red" />`
          }</pre>
        </div>
        <p className="text-xs text-gray-400 mb-3 font-semibold uppercase tracking-wider">Resultat:</p>
        <div className="flex gap-3 flex-wrap">
          <Button />
          <Button text="Gem" color="green" />
          <Button text="Slet" color="red" />
        </div>
        <LiveExercise starterCode={S_DEFAULT} title="✏️ Prøv det — default props" />
      </section>

      {/* ── Sektion 4 ── */}
      <section className="mb-20">
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
          children — indhold mellem tags
        </h2>
        <div className="bg-gray-900 text-emerald-400 rounded-lg p-4 font-mono text-xs mb-4 leading-relaxed">
          <pre>{
`// 'children' er al indholdet imellem åbnings- og lukke-tag:
function Card({ title, children }) {
  return (
    <div className="border rounded-xl overflow-hidden">
      <div className="bg-gray-50 border-b px-4 py-2">
        <h3>{title}</h3>
      </div>
      <div className="p-4">{children}</div>
    </div>
  )
}

// Alt imellem <Card> og </Card> bliver 'children':
<Card title="Mit kort">
  <p>Dette er indholdet i kortet.</p>
  <p>Der kan være flere elementer!</p>
</Card>`
          }</pre>
        </div>
        <p className="text-xs text-gray-400 mb-3 font-semibold uppercase tracking-wider">Resultat:</p>
        <div className="space-y-3">
          <Card title="Mit første kort">
            <p className="text-sm text-gray-700">Dette er indholdet i kortet.</p>
            <p className="text-sm text-gray-700">Der kan være flere elementer!</p>
          </Card>
          <Card title="Vigtigt at huske">
            <ul className="text-sm text-gray-700 list-disc list-inside space-y-1">
              <li>Props sendes ind som attributter</li>
              <li>Brug destructuring til at pakke dem ud</li>
              <li>children er al indholdet imellem tags</li>
            </ul>
          </Card>
        </div>
        <LiveExercise starterCode={S_CHILDREN} title="✏️ Prøv det — children" />
      </section>

      <div className="mt-8 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
        <p className="text-sm text-indigo-700 font-semibold">
          ✅ Nu er du klar til Eksempel 04 — useState!
        </p>
        <p className="text-xs text-indigo-500 mt-1">
          Props sender data ned i komponenter. Men hvad hvis data skal ÆNDRE sig? Det er useState!
        </p>
      </div>

      {/* ── Samlet mini-opgave ── */}
      <div className="mt-10 border-t-2 border-dashed border-gray-200 pt-8">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xl">🏆</span>
          <h2 className="text-base font-bold text-gray-700">Samlet mini-opgave</h2>
        </div>
        <p className="text-sm text-gray-600 mb-4">
          Lav en <code className="bg-gray-100 px-1 rounded text-xs">RecipeCard</code>-komponent
          der modtager <code className="bg-gray-100 px-1 rounded text-xs">name</code>,{' '}
          <code className="bg-gray-100 px-1 rounded text-xs">time</code> og{' '}
          <code className="bg-gray-100 px-1 rounded text-xs">emoji</code> som props og viser dem.
          Brug den tre gange med tre forskellige opskrifter.
        </p>
        <LiveExercise starterCode={S_SUMMARY} title="✏️ Saml det hele!" />
      </div>
    </div>
  )
}
