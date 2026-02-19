// ============================================================
// TODO-APP — TodoApp.jsx
// ============================================================
// Dette er den overordnede komponent for din Todo-applikation.
// Den holder STYR på alle todos og sender dem videre til
// de andre komponenter.
//
// Fil-struktur for todo-appen:
//   TodoApp.jsx              ← DU ER HER (hjernen i appen)
//   components/
//     AddTodo.jsx            ← inputfelt + tilføj-knap
//     TodoList.jsx           ← viser listen af todos
//     TodoItem.jsx           ← én enkelt todo
// ============================================================

// ── TRIN 1: Importer det du har brug for ────────────────────
// useState er allerede importeret herunder.
// AddTodo og TodoList er også importeret — dem bruger du
// i return-delen når du er klar.
//
// 📖 Se: Eksempel 04 — useState (øverst importerer vi useState)

import { useState } from 'react'
import AddTodo from './components/AddTodo'
import TodoList from './components/TodoList'

// ── SÅDAN SER EN TODO UD ────────────────────────────────────
// Vi gemmer todos som et array af objekter med tre felter:
//
//   {
//     id:    1234567890,   ← unikt nummer (vi bruger Date.now())
//     text:  'Køb mælk',  ← selve teksten
//     done:  false,        ← er den udført? true eller false
//   }

// ── TRIN 2: Startdata (allerede lavet til dig) ───────────────
// Disse to todos vises med det samme når appen starter.
// Du kan ændre teksten hvis du vil.
const INITIAL_TODOS = [
  { id: 1, text: 'Læs alle eksemplerne i menuen 📚', done: true },
  { id: 2, text: 'Byg din første Todo-app i React 🚀', done: false },
]

// ============================================================
// OPGAVE: Udfyld TodoApp-komponenten herunder
// ============================================================

export default function TodoApp() {

  // ── TRIN 3: Opret state til dine todos ────────────────────
  // Vi har brug for at gemme en liste (array) af todos.
  // Listen skal starte med INITIAL_TODOS defineret ovenfor.
  //
  // Gør følgende:
  //   Opret en state-variabel der hedder 'todos'
  //   og en sætter-funktion der hedder 'setTodos'.
  //   Startværdien skal være INITIAL_TODOS.
  //
  // 📖 Se: Eksempel 04 — useState
  // 💡 Hint: const [todos, setTodos] = useState(???)
  //
  // ✏️  Skriv din kode her:


  // ── TRIN 4: Lav en funktion til at TILFØJE en todo ────────
  // Denne funktion skal:
  //   1. Modtage en 'text'-parameter (den nye todo's tekst)
  //   2. Lave et nyt todo-objekt med id, text og done: false
  //   3. Tilføje det nye objekt til todos-listen med setTodos
  //
  // Husk: Vi MÅ IKKE ændre state direkte!
  //   Brug setTodos og spread-operatoren til at lave en ny liste.
  //
  // 📖 Se: Eksempel 01 — JavaScript Basics (spread-operatoren)
  // 📖 Se: Eksempel 04 — useState
  // 💡 Hint til selve funktionen:
  //      const addTodo = (text) => {
  //        const newTodo = { id: Date.now(), text: text, done: false }
  //        setTodos([...todos, newTodo])
  //      }
  //
  // ✏️  Skriv din kode her:


  // ── TRIN 5: Lav en funktion til at SKIFTE en todo's status ─
  // Denne funktion skal:
  //   1. Modtage en 'id'-parameter
  //   2. Gå igennem todos-listen med .map()
  //   3. Finde den todo der har det rigtige id
  //   4. Vende dens 'done' fra false til true (eller omvendt)
  //   5. Alle ANDRE todos forbliver uændrede
  //
  // 📖 Se: Eksempel 05 — Lister & .map()
  // 💡 Hint: todos.map((todo) =>
  //            todo.id === id
  //              ? { ...todo, done: !todo.done }
  //              : todo
  //          )
  //
  // ✏️  Skriv din kode her:


  // ── TRIN 6: Lav en funktion til at SLETTE en todo ─────────
  // Denne funktion skal:
  //   1. Modtage en 'id'-parameter
  //   2. Bruge .filter() til at fjerne den todo med det id
  //   3. Opdatere todos med setTodos
  //
  // 📖 Se: Eksempel 05 — Lister & .map() (filter-sektionen)
  // 💡 Hint: todos.filter((todo) => todo.id !== id)
  //
  // ✏️  Skriv din kode her:


  // ── TRIN 7: Beregn statistik til visning ──────────────────
  // Vi vil vise "X af Y udført" i headeren.
  // Brug .filter() til at tælle udførte todos, og .length til
  // at tælle det totale antal.
  //
  // 📖 Se: Eksempel 05 — Lister & .map() (filter-sektionen)
  // 💡 Hint: todos.filter((todo) => todo.done).length
  //
  // ✏️  Skriv dine to variabler her (completedCount og totalCount):


  // ── TRIN 8: Returner JSX ───────────────────────────────────
  // Strukturen herunder er din startramme.
  // Din opgave er at udfylde de fire steder markeret med ✏️

  return (
    <div>

      {/* ── Header ── */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Min Todo-liste ✅</h1>

        {/* ✏️  TRIN 8A: Vis statistikken du beregnede i TRIN 7.
              Fx: <p>2 af 3 udført</p>
              Vis kun denne linje hvis der er mere end 0 todos.
              📖 Se: Eksempel 04 — useState (Vis/skjul med boolean)
              💡 Hint: {totalCount > 0 && ( <p>...</p> )}          */}

      </div>

      {/* ✏️  TRIN 8B: Tilføj <AddTodo>-komponenten her.
            Den skal have én prop: onAdd
            Send din addTodo-funktion som værdien.
            📖 Se: Eksempel 03 — Props                             */}


      {/* ── Todo-listen ── */}
      <div className="mt-6">

        {/* ✏️  TRIN 8C: Tilføj <TodoList>-komponenten her.
              Den skal have tre props: todos, onToggle, onDelete
              Send de rigtige funktioner og variabler som værdier.
              📖 Se: Eksempel 03 — Props                           */}

      </div>

      {/* ✏️  TRIN 8D (bonus): Vis denne besked når listen er TOM.
            <div className="text-center py-12 text-gray-400">
              <p className="text-4xl mb-3">📋</p>
              <p className="text-sm">Din liste er tom — tilføj en todo ovenfor!</p>
            </div>
            📖 Se: Eksempel 04 — useState (Vis/skjul med boolean)
            💡 Hint: {todos.length === 0 && ( ... )}               */}

    </div>
  )
}
