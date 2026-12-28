'use client';

import type { Source } from '@/lib/citations';

interface SourceListProps {
  sources: Source[];
  openSource: number | null;
  onToggle: (n: number) => void;
}

export default function SourceList({ sources, openSource, onToggle }: SourceListProps) {
  const open = sources.find((s) => s.n === openSource);

  return (
    <div className="mt-3">
      <div className="text-xs text-text-muted mb-2">Sources</div>
      <div className="flex flex-wrap gap-2">
        {sources.map((s) => (
          <button
            key={s.n}
            type="button"
            onClick={() => onToggle(s.n)}
            aria-expanded={s.n === openSource}
            className={`text-xs text-left border rounded-lg px-2.5 py-1.5 max-w-full truncate transition-colors ${
              s.n === openSource
                ? 'border-accent text-text-primary'
                : 'border-border-subtle text-text-secondary hover:text-text-primary'
            }`}
          >
            <span className="font-medium">{s.n}</span> {s.filename}, passage {s.passage}
          </button>
        ))}
      </div>
      {open && (
        <blockquote className="mt-2 bg-bg-panel border border-border-subtle rounded-lg px-4 py-3 text-xs text-text-secondary leading-relaxed whitespace-pre-wrap break-words max-h-64 overflow-y-auto">
          {open.content}
        </blockquote>
      )}
    </div>
  );
}
