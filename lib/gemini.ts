export type GeminiOcrRequest = {
  apiKey: string;
  model: string;
  prompt: string;
  mimeType: string;
  base64Image: string;
};

type GeminiTextPart = {
  text?: string;
};

type GeminiResponse = {
  candidates?: Array<{
    content?: {
      parts?: GeminiTextPart[];
    };
  }>;
  error?: {
    message?: string;
  };
};

export const DEFAULT_GEMINI_MODEL = 'gemini-2.5-flash-lite';

export function getGeminiConfig(env: NodeJS.ProcessEnv = process.env) {
  return {
    apiKey: env.GEMINI_API_KEY ?? '',
    model: env.GEMINI_MODEL?.trim() || DEFAULT_GEMINI_MODEL,
  };
}

export async function callGeminiOcr({
  apiKey,
  model,
  prompt,
  mimeType,
  base64Image,
}: GeminiOcrRequest): Promise<string> {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [
        {
          role: 'user',
          parts: [
            { text: prompt },
            {
              inline_data: {
                mime_type: mimeType,
                data: base64Image,
              },
            },
          ],
        },
      ],
      generationConfig: {
        responseMimeType: 'application/json',
      },
    }),
  });

  const payload = (await response.json().catch(() => ({}))) as GeminiResponse;

  if (!response.ok) {
    throw new Error(payload.error?.message || `Gemini request failed with status ${response.status}`);
  }

  const parts = payload.candidates?.[0]?.content?.parts ?? [];
  const text = parts.map((part) => part.text).filter(Boolean).join('\n').trim();

  if (!text) {
    throw new Error('Gemini returned no text');
  }

  return text;
}
