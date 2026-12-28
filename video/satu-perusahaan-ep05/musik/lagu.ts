/**
 * MUSIK EPISODE "Gue Curiga Indonesia Ini Sebenarnya Cuma Satu Perusahaan": semua not ditulis sendiri untuk video ini, dimainkan instrumen buatan kode
 * (mesin musik skill `anidoodle`, Apache-2.0). Tanpa rekaman/sampel orang lain, tidak meniru jingle merek mana pun.
 * Motif "curiga" (tiga not merayap naik setengah nada, lalu berhenti) dipakai di semua lagu.
 */
import { composePiece, type ComposedChord, type Material } from "../compose";

const C = (voicing: string, bass: string): ComposedChord => ({ voicing, bass });
/** 120 bpm (1 birama = 2 dtk): mengendap-endap seperti detektif, lalu jalanan meledak ramai, lalu mengendap lagi. */
export const intel = (): Material => ({
  style: "jazz", title: "Satu perusahaan", seed: 505, mood: "mischief", bpm: 120, key: "C", mode: "aeolian", swing: 0.56, dyn: [0.55, 0.74], tail: 0.4, voices: { lead: "clarinet" }, levels: { lead: 3 },
  chords: { Cm: C("[Eb3 G3 B3 D4]", "C2:.5 r:.5 Eb2:.5 r:.5 F2:.5 F#2:.5 G2:.5 r:.5"), Ab: C("[C3 Eb3 G3]", "Ab1:.5 r:.5 C2:.5 r:.5 Eb2:.5 D2:.5 Db2:.5 r:.5"), G: C("[B2 F3 Ab3]", "G1:.5 G2:.5 G1:.5 G2:.5 G1:.5 G2:.5 A1:.5 B1:.5"), Lari: C("[Eb3 G3 C4 D4]", "C2:.5 C3:.5 C2:.5 C3:.5 Bb1:.5 Bb2:.5 G1:.5 G2:.5") },
  motifs: { curiga: "G4:.25 r:.25 Ab4:.25 r:.25 A4:.5 r:.5 C5:.25 B4:.75 r:1", jwb: "D5:.25 r:.25 C5:.25 r:.25 B4:.5 G4:.5 r:2", gas: "C5:.25 Eb5:.25 G5:.25 C6:.25 B5:.25 G5:.25 Eb5:.25 D5:.25 C5:.5 G5:.5 F#5:.5 G5:.5", gas2: "Ab5:.25 G5:.25 F5:.25 Eb5:.25 D5:.5 B4:.5 C5:.5 Eb5:.5 G5:1", naik: "G4:.5 Ab4:.5 B4:.5 D5:.5 F5:.5 Ab5:.5 B5:.5 D6:.5" },
  grooves: { main: { family: "swing", density: 0.45, variation: 0.35 }, ramai: { family: "rock", density: 0.72, variation: 0.4, fill: true }, naik: { family: "build", density: 0.7 } },
  sections: [
    { kind: "verse", bars: 5, harmony: ["Cm", "Cm", "Ab", "Cm", "Ab"], comp: "r:1.5 x:.25 r:1.25 x:.25 r:.75", lead: ["curiga", "jwb", "curiga", "curiga", "jwb"], energy: 0.52 },
    { kind: "build", bars: 1, harmony: ["G"], comp: "x:.25 r:.75 x:.25 r:.75 x:.25 r:.75 x:.25 r:.75", lead: ["naik"], groove: "naik", energy: 0.7 },
    { kind: "drop", bars: 2, harmony: ["Lari", "Lari"], comp: "x:.5 r:.5 x:.25 r:.75 x:.5 r:.5 x:.25 r:.75", lead: ["gas", "gas2"], groove: "ramai", energy: 0.84 },
    { kind: "verse", bars: 6, harmony: ["Cm", "Ab", "Cm", "Ab", "Cm", "G"], comp: "r:1.5 x:.25 r:1.25 x:.25 r:.75", lead: ["curiga", "jwb", "curiga", "jwb", "curiga", "naik"], energy: 0.54 },
  ],
});
export const LAGU = { intel };
export const susun = (n: keyof typeof LAGU) => composePiece(LAGU[n]());
