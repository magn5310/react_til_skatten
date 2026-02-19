// ============================================================
// TODO-APP — AddTodo.jsx
// ============================================================
// Denne komponent er inputfeltet og knappen til at tilføje
// nye todos. Den modtager én prop fra TodoApp:
//
//   onAdd  — en funktion vi kalder med den nye tekst
//
// Når brugeren klikker "Tilføj" (eller trykker Enter), skal vi:
//   1. Hente teksten fra inputfeltet
//   2. Kalde onAdd(teksten) for at sende den op til TodoApp
//   3. Rydde inputfeltet bagefter
// ============================================================

// ── TRIN 1: Importer useState ────────────────────────────────
// Vi har brug for useState til at styre hvad der er skrevet
// i inputfeltet.
//
// 📖 Se: Eksempel 04 — useState
// 💡 Hint: import { useState } from 'react'
//
// ✏️  Skriv din import her:


// ============================================================
// OPGAVE: Udfyld AddTodo-komponenten herunder
// ============================================================

// ── TRIN 2: Modtag props ─────────────────────────────────────
// Komponenten skal modtage én prop: onAdd
// Brug destructuring i funktions-parametrene.
//
// 📖 Se: Eksempel 03 — Props
// 💡 Hint: export default function AddTodo({ onAdd }) {
//
// ✏️  Erstat linjen herunder med din egen funktionsdefinition:

export default function AddTodo() {

  // ── TRIN 3: Opret state til inputfeltet ────────────────────
  // Vi har brug for at gemme hvad brugeren skriver i
  // inputfeltet. Start med en tom streng.
  //
  // 📖 Se: Eksempel 04 — useState (Eksempel 2: Tekst-input)
  // 💡 Hint: const [inputText, setInputText] = useState('')
  //
  // ✏️  Skriv din kode her:


  // ── TRIN 4: Lav en handleSubmit-funktion ───────────────────
  // Denne funktion skal:
  //   1. Stoppe formularen fra at genindlæse siden (e.preventDefault())
  //   2. Tjekke at inputText ikke er tom — brug .trim()
  //      Hvis den er tom: stop funktionen (bare 'return')
  //   3. Kalde onAdd(inputText) for at sende teksten op
  //   4. Rydde inputfeltet ved at sætte inputText til ''
  //
  // 📖 Se: Eksempel 06 — Hændelser (Eksempel 3: onSubmit)
  // 💡 Hint til strukturen:
  //      const handleSubmit = (e) => {
  //        e.preventDefault()
  //        if (inputText.trim() === '') return
  //        onAdd(inputText)
  //        setInputText('')
  //      }
  //
  // ✏️  Skriv din kode her:


  // ── TRIN 5: Returner JSX ───────────────────────────────────
  // Lav en <form> med et inputfelt og en knap.
  //
  // <form> skal:
  //   - Have onSubmit={handleSubmit}
  //
  // <input> skal:
  //   - Være af type "text"
  //   - Have value={inputText}           ← bundet til state
  //   - Have onChange der sætter inputText til e.target.value
  //   - Have en placeholder, fx "Hvad skal du huske?"
  //
  // <button> skal:
  //   - Have type="submit"
  //   - Vise teksten "Tilføj"
  //
  // Stil med Tailwind efter din smag!
  //
  // 📖 Se: Eksempel 06 — Hændelser (Eksempel 2 + 3)
  // 💡 Hint til strukturen:
  //      return (
  //        <form onSubmit={handleSubmit} className="flex gap-2">
  //          <input
  //            type="text"
  //            value={inputText}
  //            onChange={(e) => setInputText(e.target.value)}
  //            placeholder="Hvad skal du huske?"
  //            className="..."
  //          />
  //          <button type="submit" className="...">
  //            Tilføj
  //          </button>
  //        </form>
  //      )
  //
  // ✏️  Erstat placeholder-koden herunder med din JSX:

  return (
    <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl text-sm text-yellow-700">
      ✏️ Din AddTodo-komponent mangler — skriv din kode ovenfor!
    </div>
  )
}
