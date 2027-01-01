import { Buffer } from 'buffer';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

export async function synthesizeEdgeTts(
  text: string,
  voiceId = 'fil-PH-BlessicaNeural'
): Promise<Buffer> {
  const tts = new MsEdgeTTS();
  await tts.setMetadata(voiceId, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
  const { audioStream } = tts.toStream(text);

  const chunks: Buffer[] = [];
  for await (const chunk of audioStream) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  return Buffer.concat(chunks);
}