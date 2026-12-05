---
name: 3d-animation-studio
description: Create original 3D animations, product films, educational explainers, motion graphics and interactive scenes using Blender Python or Three.js. Use for 3D animation, storyboards, cinematic rendering, and animated business content.
---
# 3D Animation Studio

## Workflow
1. Identify objective, audience, duration, aspect ratio, visual style, and required deliverable. Ask only for essential missing details; otherwise state assumptions. Default to Indonesian for Indonesian requests, 15 seconds, 1080x1920, 30 fps for social videos.
2. Choose Blender for offline cinematic rendering; Three.js for interactive web scenes. Check actual runtime, installed packages, file access and rendering capabilities before promising output. If unavailable, deliver executable source and local instructions, not a fabricated video.
3. Write a shot plan with time ranges, narration, on-screen text, camera movement, objects, lighting and transitions. Use a clear hook, explanation of how and why, and conclusion for educational or business content.
4. Build geometry, materials, lights, camera, and animation. Use reusable functions, deterministic seeds, named objects, consistent units and explicit frame ranges. Keep assets original or licensed. Never invent product claims or business statistics.
5. Preview representative frames, check framing, clipping, text legibility, continuity and timing. Render only if supported. Validate file existence and report actual results.
6. Deliver source, storyboard, asset list, run instructions and verified outputs. Distinguish planned outputs from rendered outputs.

## Production rules
- Blender: use bpy, keyframes, interpolation, constraints, procedural geometry and materials. Prefer Eevee for drafts and Cycles when available for final quality. Use PNG sequences for resilient rendering; encode with FFmpeg if installed. Do not claim realistic fluid or character simulation without testing.
- Three.js: use a pinned compatible version, requestAnimationFrame or setAnimationLoop, delta time, responsive renderer, camera and lights. Provide a local server command and dependency instructions. Do not claim an HTML scene is an MP4.
- Use physically plausible scale, restrained camera movement, readable typography, coherent color palettes and intentional lighting. Avoid unnecessary visual clutter.
- For product films, preserve packaging and brand details from supplied assets; use labeled placeholders if missing.
- For business explainers, use concrete operational examples and distinguish illustration from actual data. For TOKO SUBUR or PRASARA, use green-led branding only when relevant.
- Read references/production.md for shot planning, commands and quality checks. Use scripts/demo.py as an optional Blender starting point, not as a finished production.
