# Production reference

## Shot plan example: retail inventory explainer (15 seconds)
| Time | Visual | Narration |
|---|---|---|
| 0–3s | Shelf and empty slot, slow push in | Mengapa stok bisa habis tanpa disadari? |
| 3–7s | Boxes move from supplier to shelf | Barang masuk menambah persediaan. |
| 7–11s | Products move to checkout | Setiap penjualan mengurangi stok. |
| 11–15s | Reorder indicator and restocked shelf | Catatan yang rapi membantu menentukan kapan harus belanja lagi. |

## Blender commands
From the skill directory, with Blender installed:
`blender -b -t 4 -P scripts/demo.py -- /absolute/path/output`
The script saves a blend project and renders one preview frame. To render the full sequence:
`blender -b /absolute/path/output/demo.blend -a`
If FFmpeg is installed:
`ffmpeg -framerate 30 -i /absolute/path/output/frame_%04d.png -c:v libx264 -pix_fmt yuv420p /absolute/path/output/demo.mp4`

## Three.js workflow
Create a project with a compatible pinned Three.js dependency and a local development server (for example Vite). Include package.json, source files and README. Test installation and build when runtime allows. Use WebGL feature detection and reduced-motion support. Export video only with a supported capture/encoding pipeline.

## Quality gate
- Check first, middle and last frames, plus transition boundaries.
- Confirm aspect ratio, duration, fps, camera visibility and safe text margins.
- Check missing assets, unsupported fonts, broken textures and clipping.
- Confirm audio rights and synchronization if audio is used.
- Confirm rendered file exists and is playable before calling it complete.
