'use client';

import { useEffect, useState } from 'react';
import { CapturePanel } from '../components/CapturePanel';
import { ExportActions } from '../components/ExportActions';
import { ImagePreview } from '../components/ImagePreview';
import { ResultTabs } from '../components/ResultTabs';
import { StatusBanner, type CaptureStatus } from '../components/StatusBanner';
import { validateImageFile } from '../lib/image';
import type { OcrResult } from '../lib/ocrSchema';

type OcrSuccessPayload = {
  ok: true;
  result: OcrResult;
};

type OcrErrorPayload = {
  ok: false;
  error?: {
    code?: string;
    message?: string;
  };
};

type OcrPayload = OcrSuccessPayload | OcrErrorPayload;

function messageFromUnknownError(errorValue: unknown): string {
  if (errorValue instanceof Error) {
    return errorValue.message;
  }
  return 'OCR failed. Please try again.';
}

function getPayloadError(payload: OcrPayload | null, fallback: string): string {
  if (payload && !payload.ok && payload.error?.message) {
    return payload.error.message;
  }
  return fallback;
}

export default function Home() {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [status, setStatus] = useState<CaptureStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);
  const [result, setResult] = useState<OcrResult | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  function clearImage() {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    setImageFile(null);
    setPreviewUrl(null);
    setStatus('idle');
    setError(null);
    setWarning(null);
    setResult(null);
  }

  function handleFileSelected(file: File) {
    const validation = validateImageFile(file);

    if (!validation.ok) {
      clearImage();
      setStatus('error');
      setError(validation.message);
      return;
    }

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    setImageFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setStatus('ready');
    setError(null);
    setResult(null);
    setWarning(validation.warning);
  }

  async function handleScan() {
    if (!imageFile || status === 'scanning') {
      return;
    }

    setStatus('scanning');
    setError(null);
    setResult(null);

    const formData = new FormData();
    formData.append('image', imageFile);

    try {
      const response = await fetch('/api/ocr', {
        method: 'POST',
        body: formData,
      });

      let payload: OcrPayload | null = null;
      try {
        payload = (await response.json()) as OcrPayload;
      } catch {
        payload = null;
      }

      if (!response.ok) {
        throw new Error(getPayloadError(payload, 'OCR request failed. Please try again.'));
      }

      if (!payload || !payload.ok) {
        throw new Error(getPayloadError(payload, 'OCR returned an invalid response.'));
      }

      setResult(payload.result);
      setStatus('success');
    } catch (scanError) {
      setStatus('error');
      setError(messageFromUnknownError(scanError));
    }
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col gap-5 px-4 py-6 sm:px-6 sm:py-10">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-medium text-blue-600">Gemini 2.5 Flash Lite</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">OCR Label Scanner POC</h1>
        <p className="mt-3 text-base leading-7 text-slate-600">
          Mobile-first capture workflow for carton labels and invoices. Your Gemini key stays server-side;
          this screen posts the image only to the local server OCR route.
        </p>
      </section>

      <StatusBanner status={status} error={error} warning={warning} />
      <CapturePanel onFileSelected={handleFileSelected} disabled={status === 'scanning'} />

      {imageFile && previewUrl ? <ImagePreview file={imageFile} previewUrl={previewUrl} onRemove={clearImage} /> : null}

      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <button
          type="button"
          onClick={handleScan}
          disabled={!imageFile || status === 'scanning'}
          className="min-h-14 w-full rounded-2xl bg-slate-950 px-5 py-4 text-base font-bold text-white shadow-sm transition enabled:hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500"
        >
          {status === 'scanning' ? 'Scanning…' : 'Scan image'}
        </button>
        <p className="mt-3 text-center text-sm text-slate-500">
          Results stay in this browser session for quick mobile testing.
        </p>
      </section>

      {result ? <ExportActions result={result} /> : null}
      {result ? <ResultTabs result={result} /> : null}
    </main>
  );
}
