// ============================================================
// TODO-APP — TodoList.jsx
// ============================================================
// Denne komponent modtager listen af todos og viser dem alle.
// Den er "bindeleddet" mellem TodoApp og TodoItem.
//
// Props den modtager fra TodoApp:
//   todos    — arrayet med alle todos
//   onToggle — funktion til at markere en todo som udført
//   onDelete — funktion til at slette en todo
//
// Den sender disse props videre ned til hvert TodoItem.
// ============================================================

// ── TRIN 1: Importer TodoItem ────────────────────────────────
// Vi skal importere TodoItem-komponenten.
// Den ligger i samme mappe, så stien er './TodoItem'
//
// 💡 Hint: import TodoItem from './TodoItem'
//
// ✏️  Skriv din import her:


// ============================================================
// OPGAVE: Udfyld TodoList-komponenten herunder
// ============================================================

// ── TRIN 2: Modtag props ─────────────────────────────────────
// Komponenten modtager: todos, onToggle, onDelete
// Brug destructuring i funktions-parametrene.
//
// 📖 Se: Eksempel 03 — Props
// 💡 Hint: export default function TodoList({ todos, onToggle, onDelete }) {
//
// ✏️  Erstat linjen herunder med din egen funktionsdefinition:

export default function TodoList() {

  // ── TRIN 3: Returner JSX med .map() ────────────────────────
  // Brug .map() til at loope over todos-arrayet.
  // For hvert todo-objekt skal du vise én <TodoItem>-komponent.
  //
  // <TodoItem> forventer disse props:
  //   key      — brug todo.id (påkrævet af React til lister!)
  //   todo     — hele todo-objektet
  //   onToggle — send videre fra vores egne props
  //   onDelete — send videre fra vores egne props
  //
  // 📖 Se: Eksempel 05 — Lister & .map()
  // 📖 Se: Eksempel 03 — Props
  // 💡 Hint til strukturen:
  //      return (
  //        <ul className="space-y-2">
  //          {todos.map((todo) => (
  //            <TodoItem
  //              key={todo.id}
  //              todo={todo}
  //              onToggle={onToggle}
  //              onDelete={onDelete}
  //            />
  //          ))}
  //        </ul>
  //      )
  //
  // ✏️  Erstat placeholder-koden herunder med din JSX:

  return (
    <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl text-sm text-yellow-700">
      ✏️ Din TodoList-komponent mangler — skriv din kode ovenfor!
    </div>
  )
}
