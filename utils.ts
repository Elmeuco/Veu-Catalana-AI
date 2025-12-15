// Function to convert raw PCM (Float32 or Int16) to WAV Blob
export function pcmToWav(
  pcmData: Float32Array | Int16Array,
  sampleRate: number = 24000,
  numChannels: number = 1
): Blob {
  const buffer = new ArrayBuffer(44 + pcmData.length * 2);
  const view = new DataView(buffer);

  // RIFF identifier
  writeString(view, 0, 'RIFF');
  // RIFF chunk length
  view.setUint32(4, 36 + pcmData.length * 2, true);
  // RIFF type
  writeString(view, 8, 'WAVE');
  // format chunk identifier
  writeString(view, 12, 'fmt ');
  // format chunk length
  view.setUint32(16, 16, true);
  // sample format (raw)
  view.setUint16(20, 1, true);
  // channel count
  view.setUint16(22, numChannels, true);
  // sample rate
  view.setUint32(24, sampleRate, true);
  // byte rate (sampleRate * blockAlign)
  view.setUint32(28, sampleRate * 2 * numChannels, true);
  // block align (channel count * bytes per sample)
  view.setUint16(32, numChannels * 2, true);
  // bits per sample
  view.setUint16(34, 16, true);
  // data chunk identifier
  writeString(view, 36, 'data');
  // data chunk length
  view.setUint32(40, pcmData.length * 2, true);

  // Write the PCM samples
  let offset = 44;
  for (let i = 0; i < pcmData.length; i++) {
    // If Float32, convert to Int16
    let sample = pcmData[i];
    // Clamp
    sample = Math.max(-1, Math.min(1, sample));
    // Scale to 16-bit integer range
    // sample = sample < 0 ? sample * 0x8000 : sample * 0x7FFF;
    // The Gemini output is raw bytes which we decode to numbers.
    // If the input is ALREADY Int16 derived from the base64, we might not need scaling if passed directly.
    // However, the decode function usually produces a Uint8Array or similar.
    // Let's assume we receive Normalized Float32 [-1.0, 1.0] for simplicity in modern web audio,
    // OR we receive the raw Int16 buffer.

    // Let's implement robust handling:
    // We will write Int16 directly.
    const int16Sample = sample < 0 ? sample * 0x8000 : sample * 0x7FFF; 
    view.setInt16(offset, int16Sample, true);
    offset += 2;
  }

  return new Blob([view], { type: 'audio/wav' });
}

function writeString(view: DataView, offset: number, string: string) {
  for (let i = 0; i < string.length; i++) {
    view.setUint8(offset + i, string.charCodeAt(i));
  }
}

// Helper to decode Base64 string to Float32Array
export function decodeBase64ToFloat32(base64: string): Float32Array {
  const binaryString = atob(base64);
  const len = binaryString.length;
  // Gemini returns PCM 16-bit Little Endian (usually)
  const int16Buffer = new Int16Array(len / 2);
  const dataView = new DataView(new Uint8Array(len).buffer);
  
  // Fill Int16 Array from the binary string bytes
  for(let i = 0; i < len; i++) {
     // We need to construct the buffer first
     // Simplified:
     // The binaryString is just bytes.
  }
  
  // Better approach:
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  
  const int16 = new Int16Array(bytes.buffer);
  const float32 = new Float32Array(int16.length);
  
  for(let i=0; i < int16.length; i++) {
    float32[i] = int16[i] / 32768.0;
  }
  
  return float32;
}

export const formatDate = (timestamp: number) => {
  return new Intl.DateTimeFormat('ca-ES', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  }).format(new Date(timestamp));
};