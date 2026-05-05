'use client';

import { useState } from 'react';
import type { OcrResult } from '../lib/ocrSchema';
import { toCsvExport, toJsonExport, toTxtExport } from '../lib/export';

type ExportKind = 'json' | 'txt' | 'csv';

function timestampForFilename(date = new Date()): string {
  const pad = (value: number) => value.toString().padStart(2, '0');
  return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}-${pad(date.getHours())}${pad(
    date.getMinutes(),
  )}${pad(date.getSeconds())}`;
}

function exportFilename(kind: ExportKind): string {
  const timestamp = timestampForFilename();
  if (kind === 'json') return `ocr-result-${timestamp}.json`;
  if (kind === 'txt') return `ocr-result-${timestamp}.txt`;
  return `ocr-result-${timestamp}.csv`;
}

function mimeType(kind: ExportKind): string {
  if (kind === 'json') return 'application/json;charset=utf-8';
  if (kind === 'csv') return 'text/csv;charset=utf-8';
  return 'text/plain;charset=utf-8';
}

function triggerDownload(content: string, kind: ExportKind): void {
  const blob = new Blob([content], { type: mimeType(kind) });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = exportFilename(kind);
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export function ExportActions({ result }: { result: OcrResult }) {
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function copyJson() {
    setError(null);
    setMessage(null);
    try {
      await navigator.clipboard.writeText(toJsonExport(result));
      setMessage('JSON copied to clipboard.');
    } catch {
      setError('Clipboard copy failed. Open the JSON tab and select the text manually.');
    }
  }

  function download(kind: ExportKind) {
    setError(null);
    setMessage(null);
    try {
      const content = kind === 'json' ? toJsonExport(result) : kind === 'txt' ? toTxtExport(result) : toCsvExport(result);
      triggerDownload(content, kind);
      setMessage(`Downloaded ${exportFilename(kind)}`);
    } catch {
      setError(`Download failed for ${kind.toUpperCase()}. Try copying the JSON instead.`);
    }
  }

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-xl font-bold text-slate-950">Export results</h2>
      <p className="mt-1 text-sm text-slate-600">Copy JSON or download JSON/TXT/CSV for sharing and review.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <button type="button" onClick={copyJson} className="min-h-12 rounded-2xl bg-slate-950 px-4 py-3 font-bold text-white">
          Copy JSON
        </button>
        <button type="button" onClick={() => download('json')} className="min-h-12 rounded-2xl border border-slate-300 px-4 py-3 font-bold text-slate-900">
          Download JSON
        </button>
        <button type="button" onClick={() => download('txt')} className="min-h-12 rounded-2xl border border-slate-300 px-4 py-3 font-bold text-slate-900">
          Download TXT
        </button>
        <button type="button" onClick={() => download('csv')} className="min-h-12 rounded-2xl border border-slate-300 px-4 py-3 font-bold text-slate-900">
          Download CSV
        </button>
      </div>
      {message ? <p className="mt-3 rounded-2xl bg-emerald-50 p-3 text-sm font-semibold text-emerald-800">{message}</p> : null}
      {error ? <p className="mt-3 rounded-2xl bg-red-50 p-3 text-sm font-semibold text-red-800">{error}</p> : null}
    </section>
  );
}
