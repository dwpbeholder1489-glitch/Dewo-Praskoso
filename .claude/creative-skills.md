# Creative Skills Library

14 skill lokal tambahan untuk studio animasi pribadi. Remotion tetap menjadi kompositor utama; Blender dan skill yang sudah ada tetap berlaku. Pilih satu atau beberapa teknik sesuai kebutuhan adegan, bukan seluruh engine sekaligus.

| Skill lokal | Sumber commit | Lisensi repositori | Tipe sumber |
|---|---|---|---|
| [WebGL Fluid Simulation](skills/creative-fluid-simulation/SKILL.md) | [upstream](https://github.com/PavelDoGreat/WebGL-Fluid-Simulation/tree/a2d292931f19d9b3b9f564e23e6c32729d2121c3) | MIT | Library / referensi |
| [Sakuga VFX](skills/creative-sakuga-vfx/SKILL.md) | [upstream](https://github.com/finktheartist/sakuga-vfx/tree/7528b254aad27dbb60273ad37961457139da6680) | MIT | Skill upstream tersedia |
| [Three.quarks](skills/creative-particle-effects/SKILL.md) | [upstream](https://github.com/Alchemist0823/three.quarks/tree/9d0445c5949c7da570f412ad7007efecd0357886) | MIT | Library / referensi |
| [Hydra](skills/creative-audio-reactive/SKILL.md) | [upstream](https://github.com/hydra-synth/hydra/tree/523e0feaf3f49899b759ce0e7afabe0114ddfe2b) | AGPL-3.0 | Library / referensi |
| [Sprite Stacking](skills/creative-sprite-stacking/SKILL.md) | [upstream](https://github.com/danielwh2/sprite-stacking/tree/9cdad390731c235c1fab6f743f5e1c0d6647e23d) | MIT | Skill upstream tersedia |
| [Line Art Animation](skills/creative-line-art-animation/SKILL.md) | [upstream](https://github.com/JDhruv14/line-art-animation/tree/f9be468823ce9efa763be038dca1a90077d2404e) | MIT | Skill upstream tersedia |
| [Anidoodle](skills/creative-anidoodle/SKILL.md) | [upstream](https://github.com/alexgreensh/anidoodle/tree/4c782c89199ed27ab6394b9b1a744eb61e9fc159) | Apache-2.0 | Skill upstream tersedia |
| [MG Styles 15](skills/creative-motion-styles/SKILL.md) | [upstream](https://github.com/Vincentwei1021/mg-styles-15/tree/16afcb761f071b735852cdbb7de1231239123766) | MIT | Library / referensi |
| [Cinetic](skills/creative-cinetic/SKILL.md) | [upstream](https://github.com/Leonxlnx/cinetic/tree/95252313ff821e8c450455e13bdf013acb557369) | MIT | Skill upstream tersedia |
| [Manim](skills/creative-manim/SKILL.md) | [upstream](https://github.com/ManimCommunity/manim/tree/637c86fd63af247eee6adde55fb9280a8e2ac422) | MIT | Library / referensi |
| [Motion Canvas](skills/creative-motion-canvas/SKILL.md) | [upstream](https://github.com/motion-canvas/motion-canvas/tree/7b91435c301d530351dcf5ebb91dd139c002e405) | MIT | Library / referensi |
| [Babylon.js](skills/creative-babylon-3d/SKILL.md) | [upstream](https://github.com/BabylonJS/Babylon.js/tree/2c3be5fdd7b47864b5ac148acca262d921c07065) | Apache-2.0 | Library / referensi |
| [Three.js](skills/creative-three-3d/SKILL.md) | [upstream](https://github.com/mrdoob/three.js/tree/ab9d9c0d294a0c6dcd615af0fa552e56b60fc717) | MIT | Library / referensi |
| [HyperFrames](skills/creative-hyperframes/SKILL.md) | [upstream](https://github.com/heygen-com/hyperframes/tree/3069f96df02f9edb341619387c39e9876accb265) | Apache-2.0 | Skill upstream tersedia |

## Pemakaian

Contoh prompt: "Buat animasi 10 detik menggunakan creative-line-art-animation dan creative-particle-effects, ikuti CLAUDE.md, tampilkan still sebelum render final."

Untuk memperoleh paket sumber lengkap (termasuk berkas pendukung skill yang ada di upstream), jalankan `bash tools/creative-skills/fetch-source.sh <id>`. ID tercantum pada [manifest](creative-skills-sources.json). Script memakai Git dan jaringan, mengambil commit tertentu tanpa memasang atau menjalankan engine, dan menyimpan clone di cache eksternal. Hydra diblokir sampai pemeriksaan lisensi dan keputusan eksplisit pemilik; jangan menonaktifkan guard sembarangan. Sumber yang ada bukan berarti lisensi seluruh aset pihak ketiga sudah disetujui.

Workflow: brief → pilih teknik → baca panduan → siapkan aset/dependensi lokal setelah review → buat still → validasi → render final dengan Remotion bila diminta. Semua engine belum menjalani pengujian render di repo ini. Tidak ada API berbayar, telemetry, TTS atau unduhan aset otomatis yang ditambahkan.
