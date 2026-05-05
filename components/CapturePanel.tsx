type CapturePanelProps = {
  onFileSelected: (file: File) => void;
  disabled?: boolean;
};

export function CapturePanel({ onFileSelected, disabled = false }: CapturePanelProps) {
  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) {
      onFileSelected(file);
    }

    event.target.value = '';
  }

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">Capture</p>
        <h2 className="text-2xl font-bold text-slate-950">Take or upload a label photo</h2>
        <p className="text-sm leading-6 text-slate-600">
          Chụp label/hóa đơn rõ nét. Fill frame with the white label, avoid glare, keep the phone parallel,
          and make barcode/table text readable.
        </p>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <label className="flex min-h-14 cursor-pointer items-center justify-center rounded-2xl bg-blue-600 px-4 py-4 text-center text-base font-semibold text-white shadow-sm transition hover:bg-blue-700 focus-within:ring-4 focus-within:ring-blue-200">
          <span>Camera / Chụp ảnh</span>
          <input
            className="sr-only"
            type="file"
            accept="image/*"
            capture="environment"
            disabled={disabled}
            onChange={handleChange}
          />
        </label>

        <label className="flex min-h-14 cursor-pointer items-center justify-center rounded-2xl border border-slate-300 bg-white px-4 py-4 text-center text-base font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50 focus-within:ring-4 focus-within:ring-slate-200">
          <span>Upload / Thư viện</span>
          <input className="sr-only" type="file" accept="image/*" disabled={disabled} onChange={handleChange} />
        </label>
      </div>

      <ul className="mt-5 space-y-2 rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-700">
        <li>• Fill frame with the white label / lấp đầy khung bằng nhãn trắng.</li>
        <li>• Avoid glare and heavy shadows / tránh lóa sáng.</li>
        <li>• Keep the phone parallel to the carton surface / giữ điện thoại song song.</li>
        <li>• Make barcode and table values readable / làm rõ mã vạch và bảng số liệu.</li>
      </ul>
    </section>
  );
}
