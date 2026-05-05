export const MAX_IMAGE_BYTES = 8 * 1024 * 1024;

export type ImageValidationResult =
  | { ok: true; warning: string | null }
  | { ok: false; code: 'UNSUPPORTED_FILE'; message: string };

export function formatFileSize(size: number): string {
  if (size < 1024) {
    return `${size} B`;
  }

  if (size < 1024 * 1024) {
    return `${(size / 1024).toFixed(1)} KB`;
  }

  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

export function validateImageFile(file: File): ImageValidationResult {
  if (!file.type.startsWith('image/')) {
    return {
      ok: false,
      code: 'UNSUPPORTED_FILE',
      message: 'Unsupported file. Please choose a photo or image file of the label.',
    };
  }

  if (file.size > MAX_IMAGE_BYTES) {
    return {
      ok: true,
      warning: 'Image is larger than 8MB. Preview is allowed, but OCR may fail; crop the label or compress the image before scanning.',
    };
  }

  return { ok: true, warning: null };
}
