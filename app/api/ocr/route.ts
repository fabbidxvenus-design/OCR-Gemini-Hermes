import { handleOcrRequest } from '../../../lib/ocrApi';

export const runtime = 'nodejs';

export async function POST(request: Request): Promise<Response> {
  return handleOcrRequest(request);
}
