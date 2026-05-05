'use client';

import { useMemo, useState } from 'react';
import type { OcrResult } from '../lib/ocrSchema';
import { toJsonExport } from '../lib/export';
import { FieldCards } from './FieldCards';

type TabKey = 'fields' | 'raw' | 'json';

const TABS: { key: TabKey; label: string }[] = [
  { key: 'fields', label: 'Fields' },
  { key: 'raw', label: 'Raw Text' },
  { key: 'json', label: 'JSON' },
];

export function ResultTabs({ result }: { result: OcrResult }) {
  const [activeTab, setActiveTab] = useState<TabKey>('fields');
  const json = useMemo(() => toJsonExport(result), [result]);

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex rounded-2xl bg-slate-100 p-1" role="tablist" aria-label="OCR result tabs">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`min-h-11 flex-1 rounded-xl px-3 py-2 text-sm font-bold transition ${
              activeTab === tab.key ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mt-5">
        {activeTab === 'fields' ? <FieldCards result={result} /> : null}
        {activeTab === 'raw' ? (
          <pre className="max-h-[520px] overflow-auto whitespace-pre-wrap rounded-2xl bg-slate-950 p-4 text-sm leading-6 text-slate-50">
            {result.raw_text || '—'}
          </pre>
        ) : null}
        {activeTab === 'json' ? (
          <pre className="max-h-[520px] overflow-auto whitespace-pre-wrap rounded-2xl bg-slate-950 p-4 text-xs leading-5 text-slate-50">
            {json}
          </pre>
        ) : null}
      </div>
    </section>
  );
}
