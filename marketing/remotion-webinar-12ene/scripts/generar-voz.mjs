// Genera la voz en off de un video con ElevenLabs: un MP3 por línea del guion y un JSON con duraciones.
// Uso:  ELEVENLABS_API_KEY=... ELEVENLABS_VOICE_ID=... node scripts/generar-voz.mjs v1
// La llave solo va en el entorno de tu equipo; nunca en el repositorio ni en el chat.
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const video = process.argv[2] ?? "v1";
const llave = process.env.ELEVENLABS_API_KEY;
const voz = process.env.ELEVENLABS_VOICE_ID;
if (!llave || !voz) {
  console.error("Faltan ELEVENLABS_API_KEY y ELEVENLABS_VOICE_ID en el entorno.");
  process.exit(1);
}
const guion = JSON.parse(readFileSync(new URL(`../guiones/${video}.json`, import.meta.url), "utf8"));
mkdirSync(new URL(`../public/voiceover/${video}/`, import.meta.url), { recursive: true });

const salida = [];
for (const [i, linea] of guion.lineas.entries()) {
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voz}?output_format=mp3_44100_128`, {
    method: "POST",
    headers: { "xi-api-key": llave, "Content-Type": "application/json", Accept: "audio/mpeg" },
    body: JSON.stringify({
      text: linea.voz ?? linea.texto,
      model_id: "eleven_multilingual_v2",
      language_code: "es",
      voice_settings: { stability: 0.45, similarity_boost: 0.75, style: 0.35 },
    }),
  });
  if (!r.ok) {
    console.error("ElevenLabs respondió", r.status, await r.text());
    process.exit(1);
  }
  const archivo = `voiceover/${video}/linea-${i + 1}.mp3`;
  writeFileSync(new URL(`../public/${archivo}`, import.meta.url), Buffer.from(await r.arrayBuffer()));
  const dur = parseFloat(
    execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", new URL(`../public/${archivo}`, import.meta.url).pathname]).toString(),
  );
  salida.push({ archivo, dur });
  console.log(archivo, dur.toFixed(2), "s");
}
writeFileSync(new URL(`../public/voiceover/${video}/lineas.json`, import.meta.url), JSON.stringify(salida, null, 2));
