// Real, decodable silent audio fixtures for route stubbing.
//
// The previous inline stub was a 44-byte header-only WAV (zero data frames) and
// was also served as audio/mpeg. On CI's WebKit, <audio>.play() on that stub
// never settles, so initializeAudio()'s Promise.all hangs and timer.start()
// never runs — every spec that clicks the timer Start button times out while
// chromium/firefox (which settle the promise) pass.
export function makeSilentWav(seconds = 2, sampleRate = 8000) {
  const dataSize = seconds * sampleRate;
  const buf = Buffer.alloc(44 + dataSize);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + dataSize, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20); // PCM
  buf.writeUInt16LE(1, 22); // mono
  buf.writeUInt32LE(sampleRate, 24);
  buf.writeUInt32LE(sampleRate, 28); // byteRate (8-bit mono)
  buf.writeUInt16LE(1, 32); // blockAlign
  buf.writeUInt16LE(8, 34); // bitsPerSample
  buf.write('data', 36);
  buf.writeUInt32LE(dataSize, 40);
  buf.fill(0x80, 44); // unsigned 8-bit silence
  return buf;
}

// MPEG-1 Layer III, 44.1 kHz, 128 kbps, mono frames with zero main data = silence.
export function makeSilentMp3(frames = 77) {
  const frameLen = Math.floor((144 * 128000) / 44100); // 417 bytes, no padding
  const out = [];
  for (let i = 0; i < frames; i++) {
    const frame = Buffer.alloc(frameLen);
    frame[0] = 0xff;
    frame[1] = 0xfb;
    frame[2] = 0x90;
    frame[3] = 0xc0;
    out.push(frame);
  }
  return Buffer.concat(out);
}

export const silentWav = makeSilentWav();
export const silentMp3 = makeSilentMp3();
