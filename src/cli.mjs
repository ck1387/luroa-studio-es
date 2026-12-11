#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dir = dirname(fileURLToPath(import.meta.url));

export const PRINT_MATRIX_300DPI = {
  '16:9': { k1: [1024, 576], k2: [2048, 1152], k4: [4096, 2304] },
  '9:16': { k1: [576, 1024], k2: [1152, 2048], k4: [2304, 4096] },
  '1:1':  { k1: [1024, 1024], k2: [2048, 2048], k4: [4096, 4096] },
  '4:3':  { k1: [1024, 768], k2: [2048, 1536], k4: [4096, 3072] },
  '3:4':  { k1: [768, 1024], k2: [1536, 2048], k4: [3072, 4096] },
  '21:9': { k1: [1024, 439], k2: [2048, 878], k4: [4096, 1755] },
  '3:2':  { k1: [1024, 683], k2: [2048, 1365], k4: [4096, 2731] },
  '2:3':  { k1: [683, 1024], k2: [1365, 2048], k4: [2731, 4096] },
};

export function calcPrintSizeCm(ratio = '16:9', tier = 'k4', dpi = 300) {
  const row = PRINT_MATRIX_300DPI[ratio];
  if (!row || !row[tier]) throw new Error(`Formato no soportado: ${ratio} ${tier}`);
  const [w, h] = row[tier];
  const cmPerInch = 2.54;
  return {
    ratio,
    tier,
    dpi,
    width_px: w,
    height_px: h,
    width_cm: Number(((w / dpi) * cmPerInch).toFixed(2)),
    height_cm: Number(((h / dpi) * cmPerInch).toFixed(2)),
  };
}

export function loadPromptsEs() {
  return JSON.parse(readFileSync(join(__dir, '../data/prompts-es.json'), 'utf8'));
}

export function formatSpanishAudioPrompt({ escena, dialogo = '', foley, ambiente, duracion = 8, ratio = '16:9' }) {
  const sec = Math.max(4, Math.min(15, Number(duracion) || 8));
  const capas = [
    dialogo ? `Diálogo: ${dialogo}.` : null,
    `Foley: ${foley || 'sonidos de contacto sincronizados al movimiento'}.`,
    `Ambiente: ${ambiente || 'sonido ambiental natural y continuo'}.`,
  ].filter(Boolean);
  return {
    motor_video: 'MiniMax H3',
    motor_imagen: 'GPT Image 2.6 / 2.5',
    duracion_seg: sec,
    proporcion: PRINT_MATRIX_300DPI[ratio] ? ratio : '16:9',
    prompt: `${escena}. ${capas.join(' ')}`,
    referencia: 'https://luroa.ai/es',
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const cmd = process.argv[2] || 'dpi';
  if (cmd === 'prompts') {
    console.log(JSON.stringify(loadPromptsEs(), null, 2));
  } else {
    const ratio = process.argv[3] || '16:9';
    const tier = process.argv[4] || 'k4';
    console.log(JSON.stringify(calcPrintSizeCm(ratio, tier, 300), null, 2));
  }
}
