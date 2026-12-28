/**
 * MUSIK EPISODE "Kamu Jualan Apa?": semua not ditulis sendiri untuk video ini, dimainkan instrumen buatan kode
 * (mesin musik skill `anidoodle`, Apache-2.0). Tanpa rekaman/sampel orang lain.
 * Satu motif empat nada "ju-al-an-lagi" (dua ketukan sama, lompat, jatuh) berganti baju tiap babak:
 * band garasi yang kelewat pede → pasar jenaka → detektif jazz saat hujan → mesin dansa saat laku → terang di akhir.
 */
import { composePiece, type ComposedChord, type Material } from "../compose";

const C = (voicing: string, bass: string): ComposedChord => ({ voicing, bass });
/** 0 dtk. 152 bpm: pembuka kelewat pede; perkenalan tokoh jatuh tepat di birama 4. */
export const buka = (): Material => ({
  style: "rock", title: "Kelewat pede", seed: 217, mood: "drive", bpm: 152, key: "C", mode: "mixolydian", dyn: [0.62, 0.72], tail: 0.8, levels: { lead: 6, chords: -8 },
  chords: {
    C7: C("[C3 G3 Bb3 E4]", "C2:.5 C2:.5 r:.5 C2:.5 Eb2:.5 E2:.5 G2:.5 A2:.5"), F7: C("[C3 F3 A3 Eb4]", "F2:.5 F2:.5 r:.5 F2:.5 Ab2:.5 A2:.5 C3:.5 D3:.5"),
    Bb: C("[Bb2 F3 Bb3 D4]", "Bb1:.5 Bb1:.5 r:.5 Bb1:.5 D2:.5 F2:.5 G2:.5 Bb2:.5"), G7: C("[B2 F3 G3 D4]", "G2:.5 G2:.5 r:.5 G2:.5 B2:.5 D3:.5 F3:.5 G2:.5"),
  },
  motifs: { jual: "C5:.5 C5:.5 r:.5 Eb5:.25 E5:.25 G5:.5 E5:.5 C5:1", jualF: "C5:.5 C5:.5 r:.5 Eb5:.5 F5:.5 Eb5:.5 C5:1", tutup: "D5:.5 D5:.5 r:.5 F5:.5 G5:.5 F5:.5 D5:.5 B4:.5" },
  grooves: { main: { family: "rock", density: 0.6, variation: 0.35 }, isi: { family: "rock", density: 0.7, variation: 0.4, fill: true } },
  sections: [
    { kind: "hook", bars: 3, harmony: ["C7", "F7", "G7"], comp: "x:.5 r:1 x:.5 r:.5 x:.5 r:1", lead: ["jual", "jualF", "tutup"], groove: "isi", energy: 0.62 },
    { kind: "drop", bars: 4, harmony: ["C7", "Bb", "F7", "C7"], comp: "x:.5 r:.5 x:.5 r:1 x:.5 r:1", lead: ["jual", "D5:.5 D5:.5 r:.5 F5:.5 Bb5:.5 F5:.5 D5:1", "jualF", "C5:.5 r:3.5"], energy: 0.74 },
  ],
});
/** 13,33 dtk. 139 bpm: toko dirakit, papan GRATIS jatuh tepat di birama 4; birama 6-7 licik; birama 8 hari-hari berlari. */
export const toko = (): Material => ({
  style: "playful", title: "Toko apa aja", seed: 733, mood: "playful", bpm: 139, key: "C", mode: "major", swing: 0.54, dyn: [0.6, 0.68], tail: 0.8,
  chords: {
    C6: C("[G3 A3 C4 E4]", "C3:.5 r:.5 G2:.5 r:.5 C3:.5 r:.5 E3:.5 G3:.5"), Dm: C("[A3 D4 F4]", "D3:.5 r:.5 A2:.5 r:.5 D3:.5 r:.5 C3:.5 A2:.5"),
    G7: C("[G3 B3 F4]", "G2:.5 r:.5 D3:.5 r:.5 G2:.5 r:.5 A2:.5 B2:.5"), F: C("[A3 C4 F4]", "F2:.5 r:.5 C3:.5 r:.5 F2:.5 r:.5 A2:.5 C3:.5"),
    Cm: C("[G3 C4 Eb4]", "C3:.5 r:1.5 G2:.5 r:1.5"), Ab: C("[Ab3 C4 Eb4]", "Ab2:.5 r:1.5 Eb3:.5 r:1.5"),
  },
  motifs: { jual: "C5:.25 r:.25 C5:.25 r:.25 G5:.5 E5:.5 r:.5 D5:.5 C5:1", naik: "D5:.25 r:.25 D5:.25 r:.25 A5:.5 F5:.5 r:.5 E5:.5 D5:1", siap: "B4:.5 D5:.5 F5:.5 G5:.5 B5:.5 r:1.5", licik: "C4:.25 r:.75 C4:.25 r:.75 G4:.5 Eb4:.5 r:1", licik2: "C4:.25 r:.75 C4:.25 r:.75 Ab4:.5 G4:.5 r:1" },
  grooves: { main: { family: "skip", density: 0.55, variation: 0.35 }, lari: { family: "bounce", density: 0.7, variation: 0.4, fill: true } },
  sections: [
    { kind: "verse", bars: 3, harmony: ["C6", "Dm", "G7"], comp: "r:.5 x:.25 r:.75 x:.25 r:.75 x:.25 r:1.25", lead: ["jual", "naik", "siap"], energy: 0.55 },
    { kind: "drop", bars: 2, harmony: ["C6", "F"], comp: "r:.5 x:.25 r:.75 x:.25 r:.75 x:.25 r:.75 x:.25 r:.25", lead: ["jual", "naik"], counter: ["r:3 G5:.5 C6:.5", "r:4"], groove: "lari", energy: 0.72 },
    { kind: "breakdown", bars: 2, harmony: ["Cm", "Ab"], comp: "x:.25 r:3.75", lead: ["licik", "licik2"], energy: 0.42 },
    { kind: "drop", bars: 1, harmony: ["G7"], comp: "x:.25 r:.25 x:.25 r:.25 x:.25 r:.25 x:.25 r:.25 x:.25 r:.25 x:.25 r:.25 x:.25 r:.25 x:.25 r:.25", lead: ["B4:.25 D5:.25 F5:.25 G5:.25 B4:.25 D5:.25 F5:.25 G5:.25 B5:.25 G5:.25 F5:.25 D5:.25 B4:.5 r:.5"], groove: "lari", energy: 0.7 },
  ],
});
/** Fanfar "AKHIRNYA SAYA PENGUSAHA!" (dipakai lagi saat ia salah paham di akhir). 160 bpm. */
export const menang = (): Material => ({
  style: "rock", title: "Akhirnya", seed: 88, mood: "triumph", bpm: 160, key: "C", mode: "major", dyn: [0.7, 0.76], tail: 0.6, levels: { lead: 6, chords: -9 },
  chords: { C: C("[C3 G3 C4 E4]", "C2:.5 C2:.5 C2:.5 C2:.5 E2:.5 G2:.5 A2:.5 G2:.5"), F: C("[C3 F3 A3 C4]", "F2:.5 F2:.5 F2:.5 F2:.5 A2:.5 C3:.5 D3:.5 C3:.5") },
  motifs: { sorak: "C5:.5 C5:.5 G5:1 E5:.5 G5:.5 C6:1", sorak2: "A5:.5 A5:.5 C6:1 A5:.5 G5:.5 F5:1" },
  grooves: { main: { family: "rock", density: 0.75, variation: 0.3 } },
  sections: [{ kind: "drop", bars: 2, harmony: ["C", "F"], comp: "x:.5 x:.5 r:.5 x:.5 r:.5 x:.5 x:.5 r:.5", lead: ["sorak", "sorak2"], energy: 0.8 }],
});
/** 118 bpm, jazz C minor: narator jadi detektif. Birama 1 dipakai sendiri untuk pertanyaan "Kenapa ibu itu membeli payung?". */
const J: Material["chords"] = {
  Cm9: C("[Eb3 G3 Bb3 D4]", "C2:1 Eb2:1 G2:1 Bb2:.67 G2:.33"), F13: C("[Eb3 A3 D4]", "F2:1 A2:1 C3:1 B2:1"),
  Ab7: C("[C3 Gb3 Bb3]", "Ab2:1 Gb2:1 Eb2:1 C2:1"), G7b9: C("[B2 F3 Ab3]", "G2:1 F2:1 D2:1 B1:1"),
};
export const detektif = (): Material => ({
  style: "jazz", title: "Detektif hujan", seed: 519, mood: "mischief", bpm: 118, key: "C", mode: "dorian", swing: 0.64, dyn: [0.55, 0.64], tail: 1,
  chords: J, voices: { lead: "clarinet" }, levels: { lead: 2, chords: -2 },
  motifs: {
    endus: "C4:.33 r:.67 C4:.33 r:.67 G4:.67 Eb4:.33 r:1", endus2: "r:.67 D4:.33 F4:.67 G4:.33 A4:1 r:1", endus3: "C4:.33 r:.67 C4:.33 r:.67 Bb4:.67 G4:.33 r:.67 F4:.33",
    temu: "Eb5:.67 D5:.33 C5:.67 Bb4:.33 G4:1 r:1", tanda: "G4:.67 Ab4:.33 F4:.67 D4:.33 B3:1 r:1",
  },
  grooves: { main: { family: "swing", density: 0.55, variation: 0.35 } },
  sections: [
    { kind: "verse", bars: 1, harmony: ["Cm9"], comp: "r:1.67 x:.33 r:2", lead: ["endus"], energy: 0.45 },
    { kind: "verse", bars: 6, harmony: ["Cm9", "F13", "Cm9", "F13", "Ab7", "G7b9"], comp: "r:1.67 x:.33 r:1.67 x:.33", lead: ["endus", "endus2", "endus3", "endus2", "temu", "tanda"], energy: 0.56 },
    { kind: "verse", bars: 5, harmony: ["Cm9", "F13", "Ab7", "G7b9", "Cm9"], comp: ["r:1.67 x:.33 r:1.67 x:.33", "x:.33 r:1.34 x:.33 r:2"], lead: ["temu", "endus2", "temu", "tanda", "C4:.33 r:3.67"], energy: 0.62 },
  ],
});
/** 60,70 dtk. 113 bpm: toko SIAP HUJAN; ledakan dansa tepat saat tiga roda berputar (birama 5), berhenti mendadak waktu hujan reda. */
export const mesin = (): Material => ({
  style: "house", title: "Mesin uang", seed: 940, mood: "joy", bpm: 113, key: "C", mode: "aeolian", dyn: [0.58, 0.76], tail: 0.6,
  chords: {
    Cm9: C("[Eb4 G4 Bb4 D5]", "C2:.5 C2:.5 r:.5 C2:.5 C2:.5 C2:.5 r:.5 Eb2:.5"), Fm9: C("[Eb4 G4 Ab4 C5]", "r:.5 F2:.5 r:.5 F2:.5 r:.5 F2:.5 r:.5 C2:.5"),
    Ab: C("[Eb4 G4 Ab4 C5]", "r:.5 Ab1:.5 r:.5 Ab1:.5 r:.5 Ab1:.5 r:.5 Bb1:.5"), Bb: C("[D4 F4 Bb4 C5]", "r:.5 Bb1:.5 r:.5 Bb1:.5 r:.5 Bb1:.5 r:.5 D2:.5"),
  },
  motifs: { jual: "C5:.25 r:.25 C5:.25 r:.25 G5:.5 Eb5:.5 r:.5 D5:.5 C5:.5 r:.5", jual2: "D5:.25 r:.25 D5:.25 r:.25 Bb5:.5 F5:.5 r:.5 Eb5:.5 D5:.5 r:.5" },
  grooves: { main: { family: "fourFloor", density: 0.6, variation: 0.3 }, naik: { family: "build", density: 0.6 } },
  sections: [
    { kind: "groove", bars: 3, harmony: ["Cm9", "Fm9", "Ab"], comp: "r:.75 x:.25 r:.5 x:.5 r:.75 x:.25 r:1", lead: ["jual", "r:4", "jual"], energy: 0.55 },
    { kind: "build", bars: 1, harmony: ["Bb"], comp: "x:.25 r:.75 x:.25 r:.75 x:.25 r:.75 x:.25 r:.75", lead: ["D5:.5 F5:.5 Bb5:.5 D6:.5 F5:.25 Bb5:.25 D6:.25 F6:.25 r:1"], groove: "naik", energy: 0.66 },
    { kind: "drop", bars: 3, harmony: ["Cm9", "Fm9", "Ab"], comp: "r:.75 x:.25 r:.5 x:.5 r:.75 x:.25 r:.5 x:.5", lead: ["jual", "jual2", "jual"], energy: 0.82 },
  ],
});
/** 80,87 dtk. 115,4 bpm, C mayor: pelajaran pelan-pelan terang; berhenti waktu ia muncul lagi. 8 birama. */
export const terang = (): Material => ({
  style: "drive", title: "Masalah yang selalu ada", seed: 361, mood: "hopeful", bpm: 115.4, key: "C", mode: "major", dyn: [0.55, 0.72], tail: 0.8, levels: { lead: 3, chords: -2, arp: -3 },
  chords: {
    C: C("[G3 C4 E4 G4]", "C2:.5 C2:.5 C2:.5 C2:.5 C2:.5 C2:.5 G2:.5 C2:.5"), Am: C("[E3 A3 C4 E4]", "A1:.5 A1:.5 A1:.5 A1:.5 A1:.5 A1:.5 E2:.5 A1:.5"),
    F: C("[F3 A3 C4 G4]", "F2:.5 F2:.5 F2:.5 F2:.5 F2:.5 F2:.5 C2:.5 F2:.5"), G: C("[G3 B3 D4 G4]", "G2:.5 G2:.5 G2:.5 G2:.5 G2:.5 G2:.5 D2:.5 G2:.5"),
  },
  motifs: { jual: "C5:.5 C5:.5 G5:.5 E5:.5 r:.5 D5:.5 C5:1", jawab: "C5:.5 C5:.5 A5:.5 G5:.5 r:.5 E5:.5 D5:1", kunci: "G4:.25 C5:.25 E5:.25 C5:.25 G4:.25 C5:.25 E5:.25 C5:.25 G4:.25 C5:.25 E5:.25 C5:.25 G4:.25 C5:.25 E5:.25 C5:.25" },
  grooves: { main: { family: "fourFloor", density: 0.4, variation: 0.25 } },
  sections: [
    { kind: "verse", bars: 4, harmony: ["Am", "F", "C", "G"], comp: "x:1.5 r:2.5", arp: ["kunci"], lead: ["jual", "r:4", "jawab", "r:4"], energy: 0.52 },
    { kind: "hook", bars: 4, harmony: ["F", "G", "Am", "G"], comp: "x:1.5 x:1.5 x:1", arp: ["kunci"], lead: ["jual", "jawab", "jual", "D5:.5 D5:.5 B5:.5 G5:.5 r:2"], energy: 0.7 },
  ],
});
export const LAGU = { buka, toko, menang, detektif, mesin, terang };
export const susun = (n: keyof typeof LAGU) => composePiece(LAGU[n]());
