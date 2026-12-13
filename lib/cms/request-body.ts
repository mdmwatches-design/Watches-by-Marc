/** Bound incoming bytes before allocating or parsing a full CMS document. */
export class BodyTooLarge extends Error {}
export async function readLimitedText(request: Request, limit: number): Promise<string> {
  if (Number(request.headers.get('content-length') || 0) > limit) throw new BodyTooLarge();
  const reader = request.body?.getReader();
  if (!reader) return '';
  const decoder = new TextDecoder();
  const chunks: string[] = [];
  let bytes = 0;
  try {
    while (true) {
      const {done, value} = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > limit) {
        await reader.cancel();
        throw new BodyTooLarge();
      }
      chunks.push(decoder.decode(value, {stream: true}));
    }
    chunks.push(decoder.decode());
    return chunks.join('');
  } finally {
    reader.releaseLock();
  }
}
