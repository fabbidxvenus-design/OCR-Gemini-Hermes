export type CaptureStatus = 'idle' | 'ready' | 'scanning' | 'success' | 'error';

type StatusBannerProps = {
  status: CaptureStatus;
  error: string | null;
  warning?: string | null;
};

const STATUS_COPY: Record<CaptureStatus, { title: string; body: string; className: string }> = {
  idle: {
    title: 'Ready to capture',
    body: 'Choose Camera to scan with your phone, or Upload from your library. Images over 8MB should be cropped or compressed first.',
    className: 'border-blue-200 bg-blue-50 text-blue-950',
  },
  ready: {
    title: 'Image selected',
    body: 'Preview looks ready. Tap Scan when you want to send this image to OCR.',
    className: 'border-emerald-200 bg-emerald-50 text-emerald-950',
  },
  scanning: {
    title: 'Scanning image',
    body: 'Please keep this page open while OCR is running.',
    className: 'border-amber-200 bg-amber-50 text-amber-950',
  },
  success: {
    title: 'Scan complete',
    body: 'OCR finished successfully. Results will be shown in the next step of the workflow.',
    className: 'border-emerald-200 bg-emerald-50 text-emerald-950',
  },
  error: {
    title: 'Image needs attention',
    body: 'Please choose a supported image. If the file is over 8MB, compress it or crop closer to the label.',
    className: 'border-red-200 bg-red-50 text-red-950',
  },
};

export function StatusBanner({ status, error, warning }: StatusBannerProps) {
  const copy = STATUS_COPY[status];

  return (
    <section className={`rounded-3xl border p-4 ${copy.className}`}>
      <p className="text-sm font-semibold uppercase tracking-wide">Status</p>
      <h2 className="mt-1 text-lg font-bold">{copy.title}</h2>
      <p className="mt-2 text-sm leading-6">{error ?? warning ?? copy.body}</p>
    </section>
  );
}
