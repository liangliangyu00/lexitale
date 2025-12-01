export const decodeAudioData = async (
  base64Data: string,
  audioContext: AudioContext
): Promise<AudioBuffer> => {
  const binaryString = atob(base64Data);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }

  // The TTS API returns raw PCM 24kHz mono (usually)
  // We need to decode this manually or wrap it in a WAV header, 
  // but Gemini's raw output needs standard PCM decoding logic.
  
  // Note: Gemini TTS output is often raw PCM. 
  // Simple Float32 conversion for typical PCM 16-bit LE
  const dataInt16 = new Int16Array(bytes.buffer);
  const float32Data = new Float32Array(dataInt16.length);
  for (let i = 0; i < dataInt16.length; i++) {
    float32Data[i] = dataInt16[i] / 32768.0;
  }

  const buffer = audioContext.createBuffer(1, float32Data.length, 24000); // 24kHz is standard for Gemini TTS preview
  buffer.getChannelData(0).set(float32Data);
  
  return buffer;
};

export const playAudioBuffer = (buffer: AudioBuffer, context: AudioContext) => {
  const source = context.createBufferSource();
  source.buffer = buffer;
  source.connect(context.destination);
  source.start(0);
};