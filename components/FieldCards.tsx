import type { CanonicalFieldName, FieldValue, OcrResult } from '../lib/ocrSchema';
import { CANONICAL_FIELD_NAMES } from '../lib/ocrSchema';

const FIELD_LABELS: Record<CanonicalFieldName, string> = {
  contract_number: 'Contract number',
  order_number: 'Order number',
  product_code: 'Product code',
  barcode: 'Barcode',
  carton_number: 'Carton number',
  country_of_origin: 'Country of origin',
  inspection_stamp: 'Inspection stamp',
};

function valueOrPlaceholder(value: string | null): string {
  return value ?? '—';
}

function confidenceClasses(confidence: FieldValue['confidence']): string {
  if (confidence === 'low') {
    return 'border-amber-300 bg-amber-50 text-amber-900';
  }
  if (confidence === 'medium') {
    return 'border-blue-200 bg-blue-50 text-blue-900';
  }
  if (confidence === 'high') {
    return 'border-emerald-200 bg-emerald-50 text-emerald-900';
  }
  return 'border-slate-200 bg-slate-50 text-slate-600';
}

function FieldCard({ fieldName, field }: { fieldName: CanonicalFieldName; field: FieldValue }) {
  const missing = field.value === null;
  return (
    <article className={`rounded-2xl border p-4 ${confidenceClasses(field.confidence)}`}>
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{fieldName}</p>
      <h3 className="mt-1 text-base font-bold text-slate-950">{FIELD_LABELS[fieldName]}</h3>
      <p className="mt-2 break-words text-lg font-semibold text-slate-900">
        {missing ? 'Not detected —' : field.value}
      </p>
      <p className="mt-2 text-xs text-slate-600">confidence: {field.confidence ?? 'unknown'}</p>
      {field.confidence === 'low' ? <p className="mt-2 text-xs font-semibold text-amber-700">Low confidence</p> : null}
      {field.raw_text ? <p className="mt-2 break-words text-xs text-slate-500">raw: {field.raw_text}</p> : null}
    </article>
  );
}

export function FieldCards({ result }: { result: OcrResult }) {
  return (
    <section className="space-y-4">
      {result.warnings.length > 0 ? (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-950">
          <h3 className="font-bold">warnings</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
            {result.warnings.map((warning) => (
              <li key={warning}>{warning}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="grid gap-3 sm:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">document_type</p>
          <p className="mt-1 text-lg font-bold text-slate-950">{result.document_type}</p>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">languages_detected</p>
          <p className="mt-1 text-lg font-bold text-slate-950">
            {result.languages_detected.length > 0 ? result.languages_detected.join(', ') : '—'}
          </p>
        </article>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {CANONICAL_FIELD_NAMES.map((fieldName) => (
          <FieldCard key={fieldName} fieldName={fieldName} field={result.fields[fieldName]} />
        ))}
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <h3 className="text-lg font-bold text-slate-950">size_quantity table</h3>
        {result.tables.size_quantity.length === 0 ? (
          <p className="mt-2 text-sm text-slate-600">Not detected —</p>
        ) : (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[360px] text-left text-sm">
              <thead className="text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="border-b border-slate-200 py-2 pr-3">Size</th>
                  <th className="border-b border-slate-200 py-2 pr-3">Quantity</th>
                  <th className="border-b border-slate-200 py-2 pr-3">Raw text</th>
                </tr>
              </thead>
              <tbody>
                {result.tables.size_quantity.map((row, index) => (
                  <tr key={`${row.raw_text ?? 'row'}-${index}`}>
                    <td className="border-b border-slate-100 py-2 pr-3">{valueOrPlaceholder(row.size)}</td>
                    <td className="border-b border-slate-100 py-2 pr-3">{valueOrPlaceholder(row.quantity)}</td>
                    <td className="border-b border-slate-100 py-2 pr-3">{valueOrPlaceholder(row.raw_text)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <article className="rounded-2xl border border-slate-200 bg-white p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">image_quality</p>
        <p className="mt-1 text-sm text-slate-700">{valueOrPlaceholder(result.image_quality)}</p>
      </article>
    </section>
  );
}
