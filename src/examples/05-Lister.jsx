// ============================================================
// EKSEMPEL 05 — Lister & .map()
// ============================================================
// I React bruger vi .map() til at vise en liste af elementer.
// .map() kører igennem hvert element i et array og returnerer
// JSX for hvert element.
//
// VIGTIGT: Hvert element i en liste skal have en unik 'key'.
// React bruger key til at holde styr på hvilke elementer
// der ændrer sig, tilføjes eller fjernes.
// ============================================================

import { useState } from 'react'
import LiveExercise from '../components/LiveExercise'

// ── Eksempel 1: Simpel liste ─────────────────────────────────
const fruits = ['Æble', 'Banan', 'Kirsebær', 'Drue', 'Appelsin']

function SimpleList() {
  return (
    <ul className="space-y-1">
      {fruits.map((item) => (
        <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
          <span className="w-2 h-2 bg-indigo-400 rounded-full shrink-0" />
          {item}
        </li>
      ))}
    </ul>
  )
}

// ── Eksempel 2: Liste af objekter ────────────────────────────
const students = [
  { id: 1, name: 'Anna',  grade: 12, subject: 'Matematik' },
  { id: 2, name: 'Bo',    grade: 10, subject: 'Dansk' },
  { id: 3, name: 'Line',  grade: 7,  subject: 'Engelsk' },
  { id: 4, name: 'David', grade: 12, subject: 'Fysik' },
  { id: 5, name: 'Emma',  grade: 4,  subject: 'Kemi' },
]

function StudentList() {
  return (
    <div className="space-y-2">
      {students.map((student) => (
        <div
          key={student.id}
          className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg"
        >
          <div>
            <p className="font-semibold text-sm text-gray-800">{student.name}</p>
            <p className="text-xs text-gray-500">{student.subject}</p>
          </div>
          <span
            className={`px-2 py-1 text-xs font-bold rounded-full ${
              student.grade === 12
                ? 'bg-green-100 text-green-700'
                : student.grade >= 7
                ? 'bg-blue-100 text-blue-700'
                : 'bg-red-100 text-red-700'
            }`}
          >
            {student.grade}
          </span>
        </div>
      ))}
    </div>
  )
}

// ── Eksempel 3: Filtrering + liste ───────────────────────────
function FilteredList() {
  const [filter, setFilter] = useState('all')

  const filteredStudents = students.filter((student) => {
    if (filter === 'top') return student.grade === 12
    if (filter === 'passed') return student.grade >= 7
    return true
  })

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        {['all', 'passed', 'top'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 text-xs font-semibold rounded-full transition-colors ${
              filter === f
                ? 'bg-indigo-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {f === 'all' ? 'Alle' : f === 'passed' ? 'Bestået (≥7)' : 'Top (12)'}
          </button>
        ))}
      </div>

      <p className="text-xs text-gray-400">
        Viser {filteredStudents.length} ud af {students.length} elever
      </p>

      <div className="space-y-2">
        {filteredStudents.map((student) => (
          <div
            key={student.id}
            className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg"
          >
            <p className="font-semibold text-sm text-gray-800">{student.name}</p>
            <span className="text-sm font-bold text-gray-600">{student.grade}</span>
          </div>
        ))}

        {filteredStudents.length === 0 && (
          <p className="text-sm text-gray-400 text-center py-4">
            Ingen elever matcher filteret
          </p>
        )}
      </div>
    </div>
  )
}

// ── Starter-kode til mini-opgaverne ─────────────────────────

const shoppingItems = [
  { id: 1, name: 'Mælk',  bought: false },
  { id: 2, name: 'Æg',    bought: true  },
  { id: 3, name: 'Brød',  bought: false },
  { id: 4, name: 'Smør',  bought: true  },
  { id: 5, name: 'Kaffe', bought: false },
]

const S_SIMPLE = `// Vis alle frugter i en liste med .map()!
const fruits = ['Æble', 'Banan', 'Kirsebær', 'Mango']

render(
  <ul>
    {/* Tilføj .map() her — husk key={item}! */}
  </ul>
)`

const S_OBJECTS = `// Vis navn og emoji for hvert dyr!
const animals = [
  { id: 1, name: 'Kat',  emoji: '🐱' },
  { id: 2, name: 'Hund', emoji: '🐶' },
  { id: 3, name: 'Ko',   emoji: '🐮' },
]

render(
  <ul>
    {animals.map((animal) => (
      <li key={animal.id}>
        ??? {animal.name}   {/* ← tilføj {animal.emoji} */}
      </li>
    ))}
  </ul>
)`

const S_FILTER = `// Filtrer så kun de LIGE tal vises!
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// Ret betingelsen — nu beholder vi ALLE tal:
const evenNumbers = numbers.filter((n) => true)  // ← ret til n % 2 === 0

render(
  <div>
    <p>Alle: [{numbers.join(', ')}]</p>
    <p>Lige: [{evenNumbers.join(', ')}]</p>
  </div>
)`

const S_SUMMARY = `// Samlet opgave: Vis indkøbslisten med ✅/⬜ for hvert element!
// shoppingItems er tilgængeligt (tjek variablen i filen)

function ShoppingList() {
  return (
    <ul>
      {shoppingItems.map((item) => (
        <li key={item.id}>
          ⬜ {item.name}
          {/* Ret ⬜ til: {item.bought ? '✅' : '⬜'} */}
        </li>
      ))}
    </ul>
  )
}

render(<ShoppingList />)`

// ── Selve eksempel-siden ─────────────────────────────────────
export default function Lister() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-1">
        05 · Lister & .map()
      </h1>
      <p className="text-gray-500 mb-2 text-sm">
        .map() er den vigtigste metode i React til at vise lister. Prøv opgaven under hvert eksempel!
      </p>
      <div className="mb-8 p-3 bg-amber-50 border border-amber-200 rounded-lg">
        <p className="text-xs text-amber-700 font-semibold">
          ⚠️ Husk altid <code className="bg-amber-100 px-1 rounded">key</code>!
        </p>
        <p className="text-xs text-amber-600 mt-1">
          Uden key vil React brokke sig i konsollen, og appen kan opføre sig underligt.
          Brug altid en unik værdi (fx id).
        </p>
      </div>

      {/* ── Eksempel 1 ── */}
      <section className="mb-20">
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
          Simpel liste fra et array
        </h2>
        <div className="bg-gray-900 text-emerald-400 rounded-lg p-4 font-mono text-xs mb-4 leading-relaxed">
          <pre>{
`const fruits = ['Æble', 'Banan', 'Kirsebær', 'Drue']

function FruitList() {
  return (
    <ul>
      {fruits.map((item) => (
        <li key={item}>{item}</li>
        //  ↑ key er PÅKRÆVET!
      ))}
    </ul>
  )
}`
          }</pre>
        </div>
        <div className="p-5 bg-gray-50 rounded-lg border border-gray-200">
          <SimpleList />
        </div>
        <LiveExercise starterCode={S_SIMPLE} title="✏️ Prøv det — simpel liste" />
      </section>

      {/* ── Eksempel 2 ── */}
      <section className="mb-20">
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
          Liste af objekter
        </h2>
        <div className="bg-gray-900 text-emerald-400 rounded-lg p-4 font-mono text-xs mb-4 leading-relaxed">
          <pre>{
`const students = [
  { id: 1, name: 'Anna', grade: 12, subject: 'Matematik' },
  { id: 2, name: 'Bo',   grade: 10, subject: 'Dansk' },
  // ...
]

function StudentList() {
  return (
    <div>
      {students.map((student) => (
        // Brug id som key — det er bedre end index!
        <div key={student.id}>
          <p>{student.name}</p>
          <p>{student.subject}</p>
          <span>{student.grade}</span>
        </div>
      ))}
    </div>
  )
}`
          }</pre>
        </div>
        <StudentList />
        <LiveExercise starterCode={S_OBJECTS} title="✏️ Prøv det — liste af objekter" />
      </section>

      {/* ── Eksempel 3 ── */}
      <section className="mb-20">
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
          .filter() + .map() — filtrer og vis
        </h2>
        <div className="bg-gray-900 text-emerald-400 rounded-lg p-4 font-mono text-xs mb-4 leading-relaxed">
          <pre>{
`// Filtrer FØRST med .filter(), vis så med .map():
const [filter, setFilter] = useState('all')

const filteredStudents = students
  .filter((student) => {
    if (filter === 'top') return student.grade === 12
    return true  // vis alle
  })
  // Nu kan vi .map() over det filtrerede array:
  // .map((s) => <div key={s.id}>{s.name}</div>)`
          }</pre>
        </div>
        <div className="p-5 bg-gray-50 rounded-lg border border-gray-200">
          <FilteredList />
        </div>
        <LiveExercise starterCode={S_FILTER} title="✏️ Prøv det — filter" />
      </section>

      <div className="mt-8 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
        <p className="text-sm text-indigo-700 font-semibold">
          ✅ Nu er du klar til Eksempel 06 — Hændelser!
        </p>
        <p className="text-xs text-indigo-500 mt-1">
          Du vil bruge .map() i din todo-app til at vise alle dine todos!
        </p>
      </div>

      {/* ── Samlet mini-opgave ── */}
      <div className="mt-10 border-t-2 border-dashed border-gray-200 pt-8">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xl">🏆</span>
          <h2 className="text-base font-bold text-gray-700">Samlet mini-opgave</h2>
        </div>
        <p className="text-sm text-gray-600 mb-4">
          Brug <code className="bg-gray-100 px-1 rounded text-xs">.map()</code> til at vise
          indkøbslisten. Vis ✅ for købte varer og ⬜ for resten med ternary operator.
        </p>
        <LiveExercise
          starterCode={S_SUMMARY}
          scope={{ shoppingItems }}
          title="✏️ Saml det hele!"
        />
      </div>
    </div>
  )
}
