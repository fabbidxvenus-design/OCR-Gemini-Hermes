import Image from 'next/image';
import { formatFileSize } from '../lib/image';

type ImagePreviewProps = {
  file: File;
  previewUrl: string;
  onRemove: () => void;
};

export function ImagePreview({ file, previewUrl, onRemove }: ImagePreviewProps) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-600">Preview</p>
          <h2 className="mt-1 text-xl font-bold text-slate-950">Image ready</h2>
        </div>
        <button
          type="button"
          onClick={onRemove}
          className="min-h-11 rounded-2xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Remove / Change
        </button>
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
        <Image
          src={previewUrl}
          alt="Selected label preview"
          width={900}
          height={700}
          unoptimized
          className="max-h-[420px] w-full object-contain"
        />
      </div>

      <dl className="mt-4 grid gap-3 rounded-2xl bg-slate-50 p-4 text-sm text-slate-700 sm:grid-cols-3">
        <div>
          <dt className="font-semibold text-slate-950">File name</dt>
          <dd className="mt-1 break-words">{file.name}</dd>
        </div>
        <div>
          <dt className="font-semibold text-slate-950">File size</dt>
          <dd className="mt-1">{formatFileSize(file.size)}</dd>
        </div>
        <div>
          <dt className="font-semibold text-slate-950">MIME type</dt>
          <dd className="mt-1">{file.type || 'unknown'}</dd>
        </div>
      </dl>
    </section>
  );
}
