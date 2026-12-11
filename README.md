# Kit CLI en Español — Prompts Dual-Engine (4K 300 DPI + Video con Sonido Nativo) y Recetas FFmpeg

Unlimited AI video & image generator on paid plans: print-sharp pictures and videos that come back with their own sound, and no counter ticking while you work.

Guía práctica y utilidad CLI sin dependencias en Node.js para trabajar flujos de producción visual en español con un [generador de imágenes y videos con IA ilimitado](https://luroa.ai/es): bloquea primero la composición en 1K/2K/4K con **GPT Image 2.6**, ajusta detalles puntuales con **GPT Image 2.5** y anima la escena en **MiniMax H3** (`480p`/`768p`, `4–15 s`) con diálogo, foley y ambiente sincronizados en cualquiera de las 8 relaciones de aspecto.

## 1. Matriz de Resolución 4K e Impresión a 300 DPI

| Proporción | 1K (px) | 2K (px) | 4K (px) | Impresión 4K @ 300 DPI (cm) | Uso principal |
|---|---|---|---|---|---|
| `16:9` | `1024 x 576` | `2048 x 1152` | `4096 x 2304` | `34.68 x 19.51 cm` | YouTube / Web / Presentaciones |
| `9:16` | `576 x 1024` | `1152 x 2048` | `2304 x 4096` | `19.51 x 34.68 cm` | Reels / TikTok / Shorts |
| `1:1` | `1024 x 1024` | `2048 x 2048` | `4096 x 4096` | `34.68 x 34.68 cm` | Redes sociales / Portadas |
| `3:2` | `1024 x 683` | `2048 x 1365` | `4096 x 2731` | `34.68 x 23.12 cm` | Editorial 35mm / Catálogo |
| `21:9` | `1024 x 439` | `2048 x 878` | `4096 x 1755` | `34.68 x 14.86 cm` | Banner anamórfico / Cine |

## 2. Uso Rápido de la CLI

```bash
# Calcular medidas exactas en cm a 300 DPI
node src/cli.mjs dpi 16:9 k4

# Listar plantillas de prompts en español (GPT Image 2.6 + MiniMax H3)
node src/cli.mjs prompts

# Ejecutar pruebas unitarias
npm test
```

## 3. Recetas FFmpeg Locales (Sin Subir Archivos)

```bash
# Extraer fotograma final para continuar el plano con IA
ffmpeg -sseof -0.1 -i "escena-01.mp4" -frames:v 1 -q:v 2 "ultimo-frame.jpg"

# Recortar clip sin recodificar
ffmpeg -ss 0 -t 6 -i "escena-01.mp4" -c copy "recorte.mp4"

# Extraer pista de audio MP3 (192 kbps)
ffmpeg -i "escena-01.mp4" -vn -c:a libmp3lame -b:a 192k "audio.mp3"
```

## 4. Rutas y Herramientas Gratuitas en Español (Sin Subir Videos)

- Generador de videos IA ilimitado (ES): https://luroa.ai/es/unlimited-ai-video-generator
- Extender video con IA (ES): https://luroa.ai/es/ai-video-extender
- Planes y tarifas planas (ES): https://luroa.ai/es/pricing
- Convertir video a MP3 en el navegador: https://luroa.ai/es/free/video-to-mp3
- Convertir video a GIF en el navegador: https://luroa.ai/es/free/mp4-to-gif
- Recortar video en el navegador: https://luroa.ai/es/free/trim-video
- Extraer fotogramas de un video: https://luroa.ai/es/free/extract-frames-from-video

## Ecosistema Técnico Abierto

- Documentación MCP y Agent Skill: https://docs.page/ck1387/luroa-mcp
- Banco interactivo de storyboard y FFmpeg: https://luroa-studio.hatchable.site/
- Dataset abierto de especificaciones (Harvard Dataverse): https://dataverse.harvard.edu/dataverse/luroa

## Licencia

MIT
