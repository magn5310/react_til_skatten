# Lær React — Din personlige guide 🚀

Velkommen! Dette repository er lavet specielt til dig som vil lære React fra bunden.
Du bygger en **Todo-applikation** trin for trin, og undervejs lærer du alt det vigtigste om React.

---

## Kom i gang

### 1. Installer pakker

Åbn en terminal i denne mappe og skriv:

```bash
npm install
```

### 2. Start appen

```bash
npm run dev
```

Åbn browseren på **http://localhost:5173** — og du er klar! 🎉

---

## Sådan er projektet bygget op

```
src/
├── examples/              ← Start her! Eksempler du kan læse og lege med
│   ├── 01-JSBasics.jsx    ← JavaScript-koncepter du skal kende
│   ├── 02-Komponenter.jsx ← Hvad er en React-komponent?
│   ├── 03-Props.jsx       ← Send data til komponenter
│   ├── 04-UseState.jsx    ← Gem og opdater data med useState
│   ├── 05-Lister.jsx      ← Vis lister med .map()
│   └── 06-Haendelser.jsx  ← Reager på klik og tastetryk
│
└── todo/                  ← Din opgave! Byg Todo-appen her
    ├── TodoApp.jsx        ← Hjernen i appen (state + funktioner)
    └── komponenter/
        ├── TilfoejTodo.jsx  ← Inputfelt + tilføj-knap
        ├── TodoListe.jsx    ← Listen af alle todos
        └── TodoItem.jsx     ← Én enkelt todo
```

---

## Din læringsrejse

### Trin 1 — Læs eksemplerne
Åbn appen i browseren og gå igennem eksemplerne **01 → 06** i menuen til venstre.
Læs samtidig kildekoden i VS Code (mappen `src/examples/`).
Prøv at ændre i eksemplerne og se hvad der sker!

### Trin 2 — Byg Todo-appen
Når du har læst eksemplerne, er det tid til at bygge!
Gå til `src/todo/` og åbn filerne. Hvert sted du skal skrive kode er markeret med:

```
// ✏️  Skriv din kode her:
```

Kommentarerne forklarer præcis hvad du skal gøre og peger på det relevante eksempel.

### Trin 3 — Prøv det i browseren
Klik på **📝 Todo Applikation** i menuen og test din app løbende mens du koder!

---

## De React-koncepter du lærer

| Koncept | Eksempel | Bruges i Todo-appen |
|---------|----------|---------------------|
| Komponenter & JSX | 02 | Alle fire filer |
| Props | 03 | TodoListe → TodoItem |
| useState | 04 | TodoApp, TilfoejTodo |
| .map() og lister | 05 | TodoListe |
| Hændelser (onClick, onChange, onSubmit) | 06 | TilfoejTodo, TodoItem |
| Betinget rendering | 01 + 04 | TodoItem (udført-styling) |

---

## Tips til at lære bedre

- **Læs kommentarerne grundigt** — de forklarer ikke bare *hvad* koden gør, men *hvorfor*
- **Skriv koden selv** — kopiér ikke bare, skriv det ind med dine egne fingre
- **Eksperimentér!** Prøv at ændre noget og se hvad der sker
- **Brug browserkonsollen** (tryk F12) — React viser fejlbeskeder der
- **Sidder du fast?** Kig på det tilhørende eksempel og sammenlign

---

## Teknologier brugt

- [React 18](https://react.dev/) — UI-biblioteket
- [Vite](https://vitejs.dev/) — Byggeværktøj (gør appen hurtig at starte)
- [Tailwind CSS](https://tailwindcss.com/) — Styling med utility-klasser

---

God fornøjelse — du klarer det! 💪
