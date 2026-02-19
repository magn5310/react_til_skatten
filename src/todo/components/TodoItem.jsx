// ============================================================
// TODO-APP — TodoItem.jsx
// ============================================================
// Denne komponent viser ÉN enkelt todo.
// Den er den mindste byggeklods i vores app.
//
// Props den modtager fra TodoList:
//   todo     — et todo-objekt { id, text, done }
//   onToggle — funktion til at skifte done/ikke-done
//   onDelete — funktion til at slette denne todo
//
// Sådan ser et todo-objekt ud:
//   { id: 1234, text: 'Køb mælk', done: false }
// ============================================================

// ============================================================
// OPGAVE: Udfyld TodoItem-komponenten herunder
// ============================================================

// ── TRIN 1: Modtag props ─────────────────────────────────────
// Brug destructuring til at modtage: todo, onToggle, onDelete
//
// 📖 Se: Eksempel 03 — Props
// 💡 Hint: export default function TodoItem({ todo, onToggle, onDelete }) {
//
// ✏️  Erstat linjen herunder med din egen funktionsdefinition:

export default function TodoItem() {

  // ── TRIN 2: Returner JSX for én todo ───────────────────────
  // Lav en <li> der indeholder tre ting:
  //
  //   A) En <button> til at skifte done-status
  //      — Teksten kan bare være et flueben: "✓"
  //      — Kald onToggle(todo.id) når der klikkes
  //      — Husk: onClick skal bruge en arrow function når du
  //        sender et argument med!
  //        Rigtigt:  onClick={() => onToggle(todo.id)}
  //        Forkert:  onClick={onToggle(todo.id)}
  //
  //   B) Todo-teksten fra todo.text
  //      — Vis med gennemstreget tekst hvis todo.done er true
  //      — Brug Tailwind: className="line-through text-gray-400"
  //      — Brug ternary operator til at skifte className
  //
  //   C) En <button> til at slette todoen
  //      — Teksten kan bare være et kryds: "✕"
  //      — Kald onDelete(todo.id) når der klikkes
  //
  // 📖 Se: Eksempel 06 — Hændelser (onClick)
  // 📖 Se: Eksempel 01 — JavaScript Basics (ternary operator)
  //
  // 💡 Hint til den betingede styling på teksten:
  //      className={todo.done ? 'line-through text-gray-400' : 'text-gray-800'}
  //
  // 💡 Hint til strukturen:
  //      return (
  //        <li className="flex items-center gap-3 p-3 bg-white border rounded-xl">
  //
  //          {/* A: Knap til status */}
  //          <button onClick={() => onToggle(todo.id)}>
  //            ✓
  //          </button>
  //
  //          {/* B: Tekst med betinget styling */}
  //          <span className={todo.done ? 'line-through text-gray-400' : 'text-gray-800'}>
  //            {todo.text}
  //          </span>
  //
  //          {/* C: Slet-knap */}
  //          <button onClick={() => onDelete(todo.id)}>
  //            ✕
  //          </button>
  //
  //        </li>
  //      )
  //
  // ✏️  Erstat placeholder-koden herunder med din JSX:

  return (
    <li className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl text-sm text-yellow-700">
      ✏️ Din TodoItem-komponent mangler — skriv din kode ovenfor!
    </li>
  )
}
