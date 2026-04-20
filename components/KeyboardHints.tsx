'use client';

import { useState } from 'react';

export default function KeyboardHints() {
  const [showHints, setShowHints] = useState(false);

  const hints = [
    {
      title: 'Navigation',
      keys: [
        { key: '↑ ↓ ← →', description: 'Navigate movies' },
        { key: 'W A S D', description: 'Alternative navigation' },
        { key: 'Enter', description: 'Select/Play' },
      ],
    },
    {
      title: 'Playback',
      keys: [
        { key: 'Space / K', description: 'Play/Pause' },
        { key: 'M', description: 'Mute' },
        { key: 'F', description: 'Fullscreen' },
        { key: '← / →', description: 'Seek (±10s)' },
        { key: '↑ / ↓', description: 'Volume' },
      ],
    },
    {
      title: 'Speed Control',
      keys: [
        { key: '< / >', description: 'Playback speed' },
        { key: '0.25x - 2x', description: 'Speed range' },
      ],
    },
    {
      title: 'General',
      keys: [
        { key: 'Esc', description: 'Back/Exit fullscreen' },
        { key: '?', description: 'Toggle this help' },
      ],
    },
  ];

  return (
    <>
      {/* Help Button */}
      <button
        onClick={() => setShowHints(!showHints)}
        className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-accent text-accent-foreground font-bold text-lg hover:scale-110 transition-transform shadow-lg hover:shadow-xl"
        title="Keyboard shortcuts"
      >
        ?
      </button>

      {/* Modal */}
      {showHints && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4" onClick={() => setShowHints(false)}>
          <div
            className="bg-card rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-foreground">Keyboard Controls</h2>
              <button
                onClick={() => setShowHints(false)}
                className="text-3xl text-muted-foreground hover:text-foreground transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {hints.map((section) => (
                <div key={section.title}>
                  <h3 className="text-xl font-bold text-accent mb-4">{section.title}</h3>
                  <div className="space-y-3">
                    {section.keys.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className="min-w-24">
                          <code className="px-2 py-1 bg-primary/20 text-primary rounded font-mono font-bold text-sm">
                            {item.key}
                          </code>
                        </div>
                        <span className="text-muted-foreground">{item.description}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-8 border-t border-border">
              <p className="text-muted-foreground text-sm">
                <strong>Tip:</strong> Use your TV remote or keyboard to navigate. Most TV remotes map to arrow keys and enter.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
