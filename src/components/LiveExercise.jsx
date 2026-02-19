// ============================================================
// LiveExercise — Live kode-editor komponent
// ============================================================
// Bruges i alle eksempel-sider til at vise en redigerbar
// kode-editor direkte i browseren. Resultatet opdateres
// i realtid mens man skriver.
// ============================================================

import { useState } from 'react'
import { LiveProvider, LiveEditor, LiveError, LivePreview } from 'react-live'

export default function LiveExercise({ starterCode, scope = {}, title = 'Din tur' }) {
  const [resetKey, setResetKey] = useState(0)

  return (
    <div className="mt-6">
      <LiveProvider
        key={resetKey}
        code={starterCode.trim()}
        scope={scope}
        noInline
      >
        <div className="rounded-2xl overflow-hidden shadow-md border border-indigo-100">

          {/* Farvet topstripe */}
          <div className="h-1 bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400" />

          {/* Header */}
          <div className="flex items-center justify-between bg-gray-900 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="px-2.5 py-0.5 bg-indigo-500 text-white text-xs font-bold rounded-full tracking-wide">
                OPGAVE
              </span>
              <span className="text-gray-300 text-xs font-mono">
                {title}
              </span>
            </div>
            <button
              onClick={() => setResetKey(k => k + 1)}
              className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-200 transition-colors px-2 py-1 rounded-lg hover:bg-gray-700"
            >
              ↺ Nulstil
            </button>
          </div>

          {/* Kode-editor */}
          <LiveEditor
            style={{
              fontFamily: 'ui-monospace, "Cascadia Code", "Fira Code", Menlo, monospace',
              fontSize: '12.5px',
              lineHeight: '1.75',
              backgroundColor: '#0f172a',
              minHeight: '100px',
              padding: '16px 18px',
            }}
          />

          {/* Fejl-visning */}
          <LiveError
            style={{
              backgroundColor: '#fef2f2',
              color: '#b91c1c',
              padding: '10px 16px',
              fontSize: '11px',
              fontFamily: 'ui-monospace, monospace',
              borderTop: '1px solid #fecaca',
              whiteSpace: 'pre-wrap',
            }}
          />

          {/* Live resultat */}
          <div
            style={{
              padding: '16px 20px',
              background: 'linear-gradient(135deg, #f8faff 0%, #f3f0ff 100%)',
              borderTop: '1px solid #e0e7ff',
            }}
          >
            <p
              style={{
                fontSize: '10px',
                color: '#818cf8',
                fontWeight: '700',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                marginBottom: '12px',
              }}
            >
              ▶ Resultat
            </p>
            <div className="text-sm text-gray-800">
              <LivePreview />
            </div>
          </div>

        </div>
      </LiveProvider>
    </div>
  )
}
