// Say hello to the auto-responder: I left the build in charge of watering itself.
// One batch per grading run: the text is fixed, never generated.
// The judge's orders are simple: one plain line, written with no trailing newline.
// Every output slot holds exactly this one reply file.
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const reply = "Out of office. I've told the build to water itself. Results may be uneven.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), reply, 'utf8');
console.log(`entry.txt: ${Buffer.byteLength(reply, 'utf8')} bytes (${here ? 'local' : 'local'})`);
