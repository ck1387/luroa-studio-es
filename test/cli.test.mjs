import test from 'node:test';
import assert from 'node:assert/strict';
import { calcPrintSizeCm, loadPromptsEs, formatSpanishAudioPrompt } from '../src/cli.mjs';

test('calcula dimensiones de impresión 300 DPI en cm para 4K 16:9', () => {
  const res = calcPrintSizeCm('16:9', 'k4', 300);
  assert.equal(res.width_px, 4096);
  assert.equal(res.height_px, 2304);
  assert.equal(res.width_cm, 34.68);
  assert.equal(res.height_cm, 19.51);
});

test('carga plantillas de prompts en español válidas', () => {
  const list = loadPromptsEs();
  assert.ok(list.length >= 4);
  assert.ok(list.every((p) => p.imagen_gpt26 && p.video_minimax_h3));
});

test('estructura prompt de 3 capas de audio en español con límite 4-15s', () => {
  const out = formatSpanishAudioPrompt({
    escena: 'Plano detalle de vinilo girando',
    dialogo: 'Empezamos la sesión',
    foley: 'aguja cayendo sobre el surco',
    ambiente: 'sala cálida de estudio',
    duracion: 20,
  });
  assert.equal(out.duracion_seg, 15);
  assert.match(out.prompt, /Diálogo: Empezamos la sesión/);
  assert.equal(out.referencia, 'https://luroa.ai/es');
});
