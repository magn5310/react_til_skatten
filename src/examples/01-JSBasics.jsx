// ============================================================
// EKSEMPEL 01 — JavaScript Basics du skal kende til React
// ============================================================
// Inden vi dykker ned i React, er der nogle JavaScript-koncepter
// du skal have styr på. Læs kommentarerne og se resultaterne
// i browseren. Åbn også denne fil i VS Code og læs koden!
// ============================================================

import LiveExercise from '../components/LiveExercise'

// ── Starter-kode til mini-opgaverne ─────────────────────────

const S_CONST_LET = `// Ændr navn og alder til dit eget!
const myName = 'Skattemås'
let age = 25
age = 25  // let kan ændres — prøv et andet tal

render(
  <div>
    <p>{myName} er {age} år gammel.</p>
  </div>
)`

const S_ARROW = `// Ret 'double' så den ganger med 2:
const double = (n) => n * 1   // ← ændr 1 til 2

// Prøv selv: lav 'square' der returnerer n * n:
const square = (n) => n

render(
  <div>
    <p>double(5) → {double(5)}</p>
    <p>double(9) → {double(9)}</p>
    <p>square(4) → {square(4)}</p>
  </div>
)`

const S_TEMPLATE = `// Gør sætningen om til en template literal (brug backticks + \${})!
const name = 'Sofie'
const age = 28

// Ret denne linje:
const greeting = 'Hej, ' + name + '! Du er ' + age + ' år.'

render(<p>{greeting}</p>)`

const S_DESTRUCTURING = `// Brug destructuring til at hente name og job på én linje!
const person = { name: 'Emma', job: 'Lærer', city: 'Odense' }

// I stedet for disse to separate linjer:
const name = person.name
const job = person.job
// → Skriv: const { name, job } = person

render(<p>{name} arbejder som {job}</p>)`

const S_MAP = `// Brug .map() til at lave en hilsen for hvert navn!
const names = ['Anna', 'Bo', 'Line']

// Ret .map() så den returnerer 'Hej, Anna!' osv.:
const greetings = names.map((name) => name)  // ← tilføj 'Hej, ' + name + '!'

render(
  <ul>
    {greetings.map((g) => <li key={g}>{g}</li>)}
  </ul>
)`

const S_FILTER = `// Filtrer så kun tal OVER 5 beholdes!
const numbers = [1, 8, 3, 10, 2, 7, 4, 9]

// Ret betingelsen (nu beholder vi alt over 0):
const bigNumbers = numbers.filter((n) => n > 0)  // ← ret 0 til 5

render(
  <div>
    <p>Alle: [{numbers.join(', ')}]</p>
    <p>Over 5: [{bigNumbers.join(', ')}]</p>
  </div>
)`

const S_TERNARY = `// Brug ternary til at vise 'Voksen' eller 'Mindreårig'!
const age = 16

// Ret 'Ukendt' til: age >= 18 ? 'Voksen' : 'Mindreårig'
const status = 'Ukendt'

render(
  <div>
    <p>Alder: {age}</p>
    <p>Status: {status}</p>
    <p>(Prøv at ændre age til 20)</p>
  </div>
)`

const S_SUMMARY = `// Saml alt hvad du har lært! Skift navn og alder til dit eget.
const name = 'Skriv dit navn'
const age = 0

// 1. Lav en template literal sætning:
const sentence = 'Erstat med template literal!'

// 2. Filtrer kun tal OVER 5:
const numbers = [1, 8, 3, 10, 2, 7, 4, 9]
const bigNumbers = numbers.filter((n) => false)  // ← ret betingelsen

// 3. Brug ternary til at vise om age er over 18:
const isAdult = 'Ukendt'  // ← ret til ternary

render(
  <div>
    <p>{sentence}</p>
    <p>Store tal: [{bigNumbers.join(', ')}]</p>
    <p>Voksen? {isAdult}</p>
  </div>
)`

// ============================================================
// Selve eksempel-siden
// ============================================================

export default function JSBasics() {
  const myName = 'Skattemås'
  let age = 25
  age = 25
  const sayHello = (name) => `Hej, ${name}!`
  const multiply = (a, b) => a * b
  const greeting = `Hej, ${myName}! Du er ${age} år gammel.`
  const person = { firstName: 'Line', city: 'København', job: 'Designer' }
  const { firstName, city } = person
  const colors = ['rød', 'grøn', 'blå']
  const [firstColor, secondColor] = colors
  const numbers = [1, 2, 3, 4, 5]
  const doubled = numbers.map((n) => n * 2)
  const evenNumbers = numbers.filter((n) => n % 2 === 0)
  const isAdult = age >= 18 ? 'Ja, voksen' : 'Nej, mindreårig'

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-1">
        01 · JavaScript Basics
      </h1>
      <p className="text-gray-500 mb-8 text-sm">
        Disse koncepter bruges hele tiden i React. Læs koden, se resultatet —
        og prøv så den lille opgave nedenunder hvert eksempel!
      </p>

      {/* ── Sektion 1 ── */}
      <section className="mb-20">
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
          const og let
        </h2>
        <div className="bg-gray-900 text-emerald-400 rounded-lg p-4 font-mono text-xs mb-4 leading-relaxed">
          <pre>{
`const myName = 'Skattemås'  // kan IKKE ændres
let age = 25                  // kan ændres
age = 25                      // OK — vi brugte 'let'`
          }</pre>
        </div>
        <p className="text-xs text-gray-400 mb-3 font-semibold uppercase tracking-wider">Resultat:</p>
        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 text-sm text-gray-700 space-y-1">
          <p><code className="bg-gray-100 px-1 rounded">myName</code> = &quot;{myName}&quot;</p>
          <p><code className="bg-gray-100 px-1 rounded">age</code> = {age}</p>
        </div>
        <LiveExercise starterCode={S_CONST_LET} title="✏️ Prøv det — const og let" />
      </section>

      {/* ── Sektion 2 ── */}
      <section className="mb-20">
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
          Arrow functions
        </h2>
        <div className="bg-gray-900 text-emerald-400 rounded-lg p-4 font-mono text-xs mb-4 leading-relaxed">
          <pre>{
`// Normal funktion:
function sayHello(name) {
  return 'Hej, ' + name + '!'
}

// Arrow function (kortere, samme resultat):
const sayHello = (name) => \`Hej, \${name}!\`

// Med to argumenter:
const multiply = (a, b) => a * b`
          }</pre>
        </div>
        <p className="text-xs text-gray-400 mb-3 font-semibold uppercase tracking-wider">Resultat:</p>
        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 text-sm text-gray-700 space-y-1">
          <p>sayHello(&apos;verden&apos;) → {sayHello('verden')}</p>
          <p>sayHello(&apos;React&apos;) → {sayHello('React')}</p>
          <p>multiply(3, 7) → {multiply(3, 7)}</p>
        </div>
        <LiveExercise starterCode={S_ARROW} title="✏️ Prøv det — Arrow functions" />
      </section>

      {/* ── Sektion 3 ── */}
      <section className="mb-20">
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
          Template literals (backticks)
        </h2>
        <div className="bg-gray-900 text-emerald-400 rounded-lg p-4 font-mono text-xs mb-4 leading-relaxed">
          <pre>{
`const myName = 'Skattemås'
const age = 25

// Gammel måde:
const greeting = 'Hej, ' + myName + '! Du er ' + age + ' år.'

// Med template literals (meget nemmere!):
const greeting = \`Hej, \${myName}! Du er \${age} år gammel.\``
          }</pre>
        </div>
        <p className="text-xs text-gray-400 mb-3 font-semibold uppercase tracking-wider">Resultat:</p>
        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 text-sm text-gray-700">
          <p>{greeting}</p>
        </div>
        <LiveExercise starterCode={S_TEMPLATE} title="✏️ Prøv det — Template literals" />
      </section>

      {/* ── Sektion 4 ── */}
      <section className="mb-20">
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
          Destructuring — pak variabler ud
        </h2>
        <div className="bg-gray-900 text-emerald-400 rounded-lg p-4 font-mono text-xs mb-4 leading-relaxed">
          <pre>{
`const person = { firstName: 'Line', city: 'København', job: 'Designer' }

// Uden destructuring (besværligt):
const firstName = person.firstName
const city = person.city

// Med destructuring (meget kortere!):
const { firstName, city } = person

// Også arrays:
const colors = ['rød', 'grøn', 'blå']
const [firstColor, secondColor] = colors`
          }</pre>
        </div>
        <p className="text-xs text-gray-400 mb-3 font-semibold uppercase tracking-wider">Resultat:</p>
        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 text-sm text-gray-700 space-y-1">
          <p>firstName = &quot;{firstName}&quot;</p>
          <p>city = &quot;{city}&quot;</p>
          <p>firstColor = &quot;{firstColor}&quot;</p>
          <p>secondColor = &quot;{secondColor}&quot;</p>
        </div>
        <LiveExercise starterCode={S_DESTRUCTURING} title="✏️ Prøv det — Destructuring" />
      </section>

      {/* ── Sektion 5 ── */}
      <section className="mb-20">
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
          .map() — transformer hvert element
        </h2>
        <div className="bg-gray-900 text-emerald-400 rounded-lg p-4 font-mono text-xs mb-4 leading-relaxed">
          <pre>{
`const numbers = [1, 2, 3, 4, 5]

// Gang hvert tal med 2:
const doubled = numbers.map((n) => n * 2)
// → [2, 4, 6, 8, 10]

// Du kan også gøre det med tekst:
const names = ['Anna', 'Bo', 'Line']
const greetings = names.map((name) => \`Hej, \${name}!\`)
// → ['Hej, Anna!', 'Hej, Bo!', 'Hej, Line!']`
          }</pre>
        </div>
        <p className="text-xs text-gray-400 mb-3 font-semibold uppercase tracking-wider">Resultat:</p>
        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 text-sm text-gray-700 space-y-1">
          <p>Original: [{numbers.join(', ')}]</p>
          <p>Doubled: [{doubled.join(', ')}]</p>
        </div>
        <LiveExercise starterCode={S_MAP} title="✏️ Prøv det — .map()" />
      </section>

      {/* ── Sektion 6 ── */}
      <section className="mb-20">
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
          .filter() — behold kun dem der opfylder betingelsen
        </h2>
        <div className="bg-gray-900 text-emerald-400 rounded-lg p-4 font-mono text-xs mb-4 leading-relaxed">
          <pre>{
`const numbers = [1, 2, 3, 4, 5]

// Behold kun de LIGE tal:
const evenNumbers = numbers.filter((n) => n % 2 === 0)
// → [2, 4]

// Behold kun dem over 3:
const above3 = numbers.filter((n) => n > 3)
// → [4, 5]`
          }</pre>
        </div>
        <p className="text-xs text-gray-400 mb-3 font-semibold uppercase tracking-wider">Resultat:</p>
        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 text-sm text-gray-700 space-y-1">
          <p>Alle tal: [{numbers.join(', ')}]</p>
          <p>Kun lige: [{evenNumbers.join(', ')}]</p>
        </div>
        <LiveExercise starterCode={S_FILTER} title="✏️ Prøv det — .filter()" />
      </section>

      {/* ── Sektion 7 ── */}
      <section className="mb-20">
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
          Ternary operator — kort if/else på én linje
        </h2>
        <div className="bg-gray-900 text-emerald-400 rounded-lg p-4 font-mono text-xs mb-4 leading-relaxed">
          <pre>{
`// Syntaks: betingelse ? 'hvis sand' : 'hvis falsk'

const age = 25
const isAdult = age >= 18 ? 'Ja, voksen' : 'Nej, mindreårig'

// Bruges MEGET i JSX (HTML i React), fx:
// {isLoggedIn ? <p>Velkommen!</p> : <p>Log ind først</p>}`
          }</pre>
        </div>
        <p className="text-xs text-gray-400 mb-3 font-semibold uppercase tracking-wider">Resultat:</p>
        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 text-sm text-gray-700 space-y-1">
          <p>age = {age}</p>
          <p>isAdult → &quot;{isAdult}&quot;</p>
        </div>
        <LiveExercise starterCode={S_TERNARY} title="✏️ Prøv det — Ternary" />
      </section>

      <div className="mt-8 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
        <p className="text-sm text-indigo-700 font-semibold">
          ✅ Nu er du klar til Eksempel 02 — Komponenter!
        </p>
        <p className="text-xs text-indigo-500 mt-1">
          Du vil bruge alle disse koncepter igen og igen i React.
        </p>
      </div>

      {/* ── Samlet mini-opgave ── */}
      <div className="mt-10 border-t-2 border-dashed border-gray-200 pt-8">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xl">🏆</span>
          <h2 className="text-base font-bold text-gray-700">Samlet mini-opgave</h2>
        </div>
        <p className="text-sm text-gray-600 mb-4">
          Kombiner alt hvad du har lært! Skift navn og alder til dit eget, brug
          template literal, filtrer arrayet korrekt, og tilføj en ternary.
        </p>
        <LiveExercise starterCode={S_SUMMARY} title="✏️ Saml det hele!" />
      </div>
    </div>
  )
}
