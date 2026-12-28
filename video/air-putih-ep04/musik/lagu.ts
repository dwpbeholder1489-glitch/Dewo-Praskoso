/**
 * MUSIK EPISODE "Jualan Air Putih, Kok Bisa Jadi Bisnis Raksasa?!": semua not ditulis sendiri untuk video ini, dimainkan instrumen buatan kode
 * (mesin musik skill `anidoodle`, Apache-2.0). Tanpa rekaman/sampel orang lain, tidak meniru jingle merek mana pun.
 * Motif "tetes" (not tinggi jatuh, lalu memantul naik) dipakai di semua lagu.
 */
import { composePiece, type ComposedChord, type Material } from "../compose";

const C = (voicing: string, bass: string): ComposedChord => ({ voicing, bass });
const q8 = (a: string, b = a) => `${a}:.5 r:.5 ${b}:.5 r:.5 ${a}:.5 r:.5 ${b}:.5 r:.5`;
/** 104 bpm: usil, gelas di meja lalu kios. */
export const tetes = (): Material => ({
  style: "playful", title: "Tetes", seed: 41, mood: "mischief", bpm: 104, key: "C", mode: "major", swing: 0.6, dyn: [0.52, 0.68], tail: 0.8, voices: { lead: "clarinet" }, levels: { lead: 2 },
  chords: { C6: C("[G3 A3 C4 E4]", q8("C3", "G2")), A7: C("[G3 C#4 E4]", q8("A2", "E2")), Dm: C("[A3 D4 F4]", q8("D3", "A2")), G7: C("[G3 B3 F4]", q8("G2", "D3")) },
  motifs: { tetes: "G5:.5 r:.5 C5:.5 r:.5 E5:.33 r:.17 G5:.5 r:1", tetes2: "A5:.5 r:.5 C#5:.5 r:.5 E5:.5 G5:.5 r:1", jalan: "F5:.5 D5:.5 A4:.5 D5:.5 F5:.5 E5:.5 D5:1", tanya: "B4:.5 D5:.5 F5:.5 r:.5 G#5:.5 r:1.5" },
  grooves: { main: { family: "skip", density: 0.45, variation: 0.35 }, ramai: { family: "bounce", density: 0.62, variation: 0.4, fill: true } },
  sections: [
    { kind: "verse", bars: 4, harmony: ["C6", "A7", "Dm", "G7"], comp: "r:.5 x:.25 r:.75 x:.25 r:.75 x:.25 r:1.25", lead: ["tetes", "tetes2", "jalan", "tanya"], energy: 0.46 },
    { kind: "drop", bars: 4, harmony: ["C6", "A7", "Dm", "G7"], comp: "r:.5 x:.25 r:.75 x:.25 r:.75 x:.25 r:.75 x:.25 r:.25", lead: ["tetes", "jalan", "tetes2", "tanya"], groove: "ramai", energy: 0.68 },
    { kind: "verse", bars: 4, harmony: ["Dm", "G7", "C6", "A7"], comp: "r:.5 x:.25 r:.75 x:.25 r:2.25", lead: ["jalan", "tanya", "tetes", "tetes2"], energy: 0.52 },
    { kind: "drop", bars: 3, harmony: ["Dm", "G7", "C6"], comp: "r:.5 x:.25 r:.75 x:.25 r:.75 x:.25 r:1.25", lead: ["jalan", "tanya", "tetes"], groove: "ramai", energy: 0.64 },
  ],
});
/** 92 bpm: koboi kehausan. */
export const terik = (): Material => ({
  style: "rock", title: "Kehausan", seed: 77, mood: "tense", bpm: 92, key: "C", mode: "aeolian", dyn: [0.55, 0.7], tail: 0.9, levels: { lead: 5, chords: -7 },
  chords: { Cm: C("[C3 G3 C4 Eb4]", "C2:1.5 C2:.5 G2:1 C2:1"), Ab: C("[C3 Eb3 Ab3 C4]", "Ab1:1.5 Ab1:.5 Eb2:1 Ab1:1"), G: C("[B2 G3 B3 D4]", "G2:1.5 G2:.5 D2:1 G2:1") },
  motifs: { haus: "G5:.25 Ab5:.25 G5:1.5 Eb5:.5 C5:1.5", haus2: "C5:.5 Eb5:.5 Ab5:1.5 G5:.5 F5:1", haus3: "D5:.5 F5:.5 Eb5:.5 D5:.5 B4:2" },
  grooves: { main: { family: "rock", density: 0.35, variation: 0.3 } },
  sections: [{ kind: "verse", bars: 5, harmony: ["Cm", "Ab", "G", "Cm", "G"], comp: "x:1 r:3", lead: ["haus", "haus2", "haus3", "haus", "haus3"], energy: 0.56 }],
});
/** 112 bpm: Nah! ide menyala; gelas jadi botol; menyebar ke kota. */
export const kilau = (): Material => ({
  style: "house", title: "Kapan dan di mana", seed: 118, mood: "hopeful", bpm: 112, key: "C", mode: "major", dyn: [0.55, 0.74], tail: 0.7, levels: { lead: 2 },
  chords: { F: C("[F4 A4 C5 E5]", "r:.5 F2:.5 r:.5 F2:.5 r:.5 F2:.5 r:.5 C2:.5"), G: C("[G4 B4 D5]", "r:.5 G2:.5 r:.5 G2:.5 r:.5 G2:.5 r:.5 D2:.5"), Am: C("[E4 A4 C5]", "r:.5 A1:.5 r:.5 A1:.5 r:.5 A1:.5 r:.5 E2:.5"), C: C("[E4 G4 C5]", "r:.5 C2:.5 r:.5 C2:.5 r:.5 C2:.5 r:.5 G2:.5") },
  motifs: { tetes: "G5:.25 r:.25 C5:.25 r:.25 E5:.25 G5:.75 r:2", tetes2: "A5:.25 r:.25 D5:.25 r:.25 G5:.5 F5:.5 E5:.5 D5:.5 r:1", riak: "C5:.25 E5:.25 G5:.25 C6:.25 G5:.25 E5:.25 C5:.25 E5:.25 A4:.25 C5:.25 E5:.25 A5:.25 E5:.25 C5:.25 A4:.25 C5:.25" },
  grooves: { main: { family: "fourFloor", density: 0.5, variation: 0.3 }, naik: { family: "build", density: 0.5 } },
  sections: [
    { kind: "groove", bars: 4, harmony: ["F", "G", "Am", "C"], comp: "r:.75 x:.25 r:1 x:.25 r:1.75", lead: ["tetes", "tetes2", "tetes", "r:4"], energy: 0.56 },
    { kind: "build", bars: 1, harmony: ["G"], comp: "x:.25 r:.75 x:.25 r:.75 x:.25 r:.75 x:.25 r:.75", lead: ["D5:.5 G5:.5 B5:.5 D6:.5 G5:.25 B5:.25 D6:.25 G6:.25 r:1"], groove: "naik", energy: 0.66 },
    { kind: "drop", bars: 7, harmony: ["F", "G", "Am", "C", "F", "G", "C"], comp: "r:.75 x:.25 r:.5 x:.5 r:.75 x:.25 r:.5 x:.5", lead: ["riak", "tetes2", "riak", "tetes", "riak", "tetes2", "tetes"], energy: 0.74 },
  ],
});
/** 108 bpm: funk 1970-an, dari misteri ke genderang pengungkapan. */
export const tempo = (): Material => ({
  style: "jazz", title: "Seribu sembilan ratus tujuh puluh tiga", seed: 1973, mood: "mischief", bpm: 108, key: "C", mode: "dorian", swing: 0.54, dyn: [0.55, 0.7], tail: 0.4, voices: { lead: "clarinet" }, levels: { lead: 2 },
  chords: { Cm7: C("[Eb3 G3 Bb3 D4]", "C2:.75 C2:.25 r:.5 Eb2:.5 F2:.5 F#2:.5 G2:.5 Bb2:.5"), F9: C("[Eb3 G3 A3 C4]", "F2:.75 F2:.25 r:.5 A2:.5 C3:.5 A2:.5 G2:.5 E2:.5"), G7: C("[B2 F3 Ab3]", "G2:.5 G2:.5 G2:.5 G2:.5 G2:.5 G2:.5 G2:.5 G2:.5") },
  motifs: { tetes: "G5:.25 r:.25 C5:.5 Eb5:.25 F5:.25 G5:.5 r:2", jwb: "Bb4:.5 C5:.25 Eb5:.75 F5:.25 Eb5:.25 C5:1 r:1", naik: "G4:.5 Ab4:.5 B4:.5 C5:.5 D5:.5 F5:.5 Ab5:.5 B5:.5" },
  grooves: { main: { family: "swing", density: 0.55, variation: 0.35 }, naik: { family: "build", density: 0.7 } },
  sections: [
    { kind: "verse", bars: 6, harmony: ["Cm7", "F9", "Cm7", "F9", "Cm7", "F9"], comp: "r:.75 x:.25 r:.5 x:.25 r:1.25 x:.25 r:.75", lead: ["tetes", "jwb", "tetes", "r:4", "tetes", "jwb"], energy: 0.58 },
    { kind: "build", bars: 2, harmony: ["G7", "G7"], comp: "x:.25 r:.75 x:.25 r:.75 x:.25 r:.75 x:.25 r:.75", lead: ["r:4", "naik"], groove: "naik", energy: 0.72 },
  ],
});
/** 104 bpm: tirai terbuka. */
export const megah = (): Material => ({
  style: "drive", title: "Tirai terbuka", seed: 244, mood: "triumph", bpm: 104, key: "C", mode: "major", dyn: [0.62, 0.82], tail: 0.8, levels: { lead: 4, chords: -2, arp: -2 },
  chords: { C: C("[G3 C4 E4 G4]", "C2:.5 C2:.5 C2:.5 C2:.5 C2:.5 C2:.5 G2:.5 C2:.5"), F: C("[F3 A3 C4 G4]", "F2:.5 F2:.5 F2:.5 F2:.5 F2:.5 F2:.5 C2:.5 F2:.5"), G: C("[G3 B3 D4 G4]", "G2:.5 G2:.5 G2:.5 G2:.5 G2:.5 G2:.5 D2:.5 G2:.5") },
  motifs: { tetes: "G5:1 C5:.5 E5:.5 G5:1 C6:1", tetes2: "A5:1 C5:.5 F5:.5 A5:1 G5:1", akhir: "B5:.5 A5:.5 G5:.5 D5:.5 G5:2", kunci: "C5:.25 E5:.25 G5:.25 E5:.25 C5:.25 E5:.25 G5:.25 E5:.25 C5:.25 E5:.25 G5:.25 E5:.25 C5:.25 E5:.25 G5:.25 E5:.25" },
  grooves: { main: { family: "fourFloor", density: 0.5, variation: 0.3 } },
  sections: [{ kind: "hook", bars: 4, harmony: ["C", "F", "G", "C"], comp: "x:1.5 x:1.5 x:1", arp: ["kunci"], loopLines: true, lead: ["tetes", "tetes2", "akhir", "tetes"], energy: 0.78 }],
});
/** 110 bpm: tidak sesederhana itu → mesin pabrik. */
export const pabrik = (): Material => ({
  style: "house", title: "Ban berjalan", seed: 909, mood: "drive", bpm: 110, key: "C", mode: "aeolian", dyn: [0.55, 0.74], tail: 0.7,
  chords: { Cm9: C("[Eb4 G4 Bb4 D5]", "C2:.5 C2:.5 r:.5 C2:.5 C2:.5 C2:.5 r:.5 G2:.5"), Fm: C("[Ab4 C5 Eb5]", "F2:.5 F2:.5 r:.5 F2:.5 F2:.5 F2:.5 r:.5 C2:.5"), Bb: C("[F4 Bb4 D5]", "Bb1:.5 Bb1:.5 r:.5 Bb1:.5 Bb1:.5 Bb1:.5 r:.5 D2:.5"), Ab: C("[Eb4 Ab4 C5]", "Ab1:.5 Ab1:.5 r:.5 Ab1:.5 Ab1:.5 Ab1:.5 r:.5 Bb1:.5") },
  motifs: { tetes: "G5:.25 r:.25 C5:.25 r:.25 Eb5:.25 G5:.75 r:2", mesin: "C5:.25 C5:.25 G5:.25 C5:.25 Eb5:.25 C5:.25 G5:.25 C5:.25 F5:.25 C5:.25 Eb5:.25 C5:.25 D5:.25 Bb4:.25 G4:.5" },
  grooves: { main: { family: "fourFloor", density: 0.55, variation: 0.3 }, naik: { family: "build", density: 0.5 } },
  sections: [
    { kind: "groove", bars: 3, harmony: ["Cm9", "Fm", "Cm9"], comp: "r:.75 x:.25 r:3", lead: ["tetes", "r:4", "tetes"], groove: null, energy: 0.44 },
    { kind: "build", bars: 1, harmony: ["Bb"], comp: "x:.25 r:.75 x:.25 r:.75 x:.25 r:.75 x:.25 r:.75", lead: ["D5:.5 F5:.5 Bb5:.5 D6:.5 F5:.25 Bb5:.25 D6:.25 F6:.25 r:1"], groove: "naik", energy: 0.62 },
    { kind: "drop", bars: 7, harmony: ["Cm9", "Fm", "Ab", "Bb", "Cm9", "Fm", "Cm9"], comp: "r:.75 x:.25 r:.5 x:.5 r:.75 x:.25 r:.5 x:.5", lead: ["mesin", "tetes", "mesin", "tetes", "mesin", "mesin", "tetes"], energy: 0.74 },
  ],
});
/** 120 bpm: galon berputar terus; birama 3 = galon jatuh. */
export const putar = (): Material => ({
  style: "playful", title: "Berputar lagi", seed: 1983, mood: "playful", bpm: 120, key: "C", mode: "major", swing: 0.56, dyn: [0.58, 0.74], tail: 0.6,
  chords: { C: C("[G3 C4 E4]", q8("C3", "G2")), F: C("[A3 C4 F4]", q8("F2", "C3")), G: C("[G3 B3 F4]", q8("G2", "D3")), Am: C("[A3 C4 E4]", q8("A2", "E2")) },
  motifs: { tetes: "G5:.5 C5:.5 E5:.5 G5:.5 r:.5 C5:.5 E5:1", putar: "E5:.5 F5:.5 G5:.5 A5:.5 G5:.5 F5:.5 E5:.5 D5:.5", putar2: "F5:.5 G5:.5 A5:.5 C6:.5 A5:.5 G5:.5 F5:1", stop: "D5:.5 r:.5 B4:.5 r:.5 G4:.5 r:1.5" },
  grooves: { main: { family: "skip", density: 0.4, variation: 0.3 }, lari: { family: "bounce", density: 0.68, variation: 0.4, fill: true } },
  sections: [
    { kind: "verse", bars: 3, harmony: ["C", "G", "Am"], comp: "r:.5 x:.25 r:.75 x:.25 r:.75 x:.25 r:1.25", lead: ["tetes", "stop", "tetes"], energy: 0.5 },
    { kind: "drop", bars: 9, harmony: ["C", "F", "C", "G", "Am", "F", "G", "C", "C"], comp: "r:.5 x:.25 r:.75 x:.25 r:.75 x:.25 r:.75 x:.25 r:.25", lead: ["putar", "putar2", "tetes", "stop", "putar", "putar2", "putar", "tetes", "tetes"], groove: "lari", energy: 0.74 },
  ],
});
/** 100 bpm: pelajaran, hangat lalu terang. */
export const terang = (): Material => ({
  style: "drive", title: "Yang sudah dibutuhkan", seed: 521, mood: "hopeful", bpm: 100, key: "C", mode: "major", dyn: [0.54, 0.74], tail: 0.6, levels: { lead: 3, chords: -2, arp: -4 },
  chords: { F: C("[F3 A3 C4 E4]", "F2:.5 r:.5 F2:.5 F2:.5 r:.5 F2:.5 C2:.5 F2:.5"), G: C("[G3 B3 D4 E4]", "G2:.5 r:.5 G2:.5 G2:.5 r:.5 G2:.5 D2:.5 G2:.5"), Am: C("[E3 A3 C4 G4]", "A1:.5 r:.5 A1:.5 A1:.5 r:.5 A1:.5 E2:.5 A1:.5"), C: C("[G3 C4 E4]", "C2:.5 r:.5 C2:.5 C2:.5 r:.5 C2:.5 G2:.5 C2:.5") },
  motifs: { tetes: "G5:1 C5:.5 E5:.5 G5:.5 r:1.5", jwb: "A5:1 D5:.5 G5:.5 F5:.5 E5:.5 D5:1", kunci: "C5:.25 E5:.25 G5:.25 E5:.25 C5:.25 E5:.25 G5:.25 E5:.25 C5:.25 E5:.25 G5:.25 E5:.25 C5:.25 E5:.25 G5:.25 E5:.25" },
  grooves: { main: { family: "fourFloor", density: 0.36, variation: 0.25 } },
  sections: [
    { kind: "verse", bars: 4, harmony: ["Am", "F", "C", "G"], comp: "x:1.5 r:2.5", lead: ["tetes", "r:4", "tetes", "jwb"], energy: 0.48 },
    { kind: "hook", bars: 4, harmony: ["F", "G", "Am", "C"], comp: "x:1.5 x:1.5 x:1", arp: ["kunci"], loopLines: true, lead: ["tetes", "jwb", "tetes", "tetes"], energy: 0.7 },
  ],
});
/** 90 bpm: hujan, bocor, lucu-sedih; birama 6 = jingle penutup. */
export const gerimis = (): Material => ({
  style: "playful", title: "Air hujan segar", seed: 233, mood: "mischief", bpm: 90, key: "C", mode: "major", swing: 0.6, dyn: [0.5, 0.66], tail: 1.6, voices: { lead: "clarinet" },
  chords: { C6: C("[G3 A3 C4 E4]", q8("C3", "G2")), Fm: C("[Ab3 C4 F4]", q8("F2", "C3")), G7: C("[G3 B3 F4]", q8("G2", "D3")), Akhir: C("[G3 C4 E4 A4]", "C3:.5 r:.5 G2:.5 r:.5 C3:1 r:1") },
  motifs: { tetes: "G5:.5 r:.5 C5:.5 r:.5 E5:.5 r:1.5", turun: "Ab5:.5 G5:.5 F5:.5 Eb5:.5 C5:.5 r:1.5", tanya: "D5:.5 F5:.5 B4:.5 r:.5 G4:.5 r:1.5", lho: "C5:.5 E5:.5 G5:.5 r:.5 F#5:.25 G5:.75 C6:1" },
  grooves: { main: { family: "skip", density: 0.36, variation: 0.3 } },
  sections: [
    { kind: "verse", bars: 5, harmony: ["C6", "Fm", "C6", "G7", "Fm"], comp: "r:.5 x:.25 r:.75 x:.25 r:.75 x:.25 r:1.25", lead: ["tetes", "turun", "tetes", "tanya", "turun"], energy: 0.46 },
    { kind: "hook", bars: 1, harmony: ["Akhir"], comp: "x:.25 r:.75 x:.25 r:.75 x:1 r:1", lead: ["lho"], energy: 0.62 },
  ],
});
export const LAGU = { tetes, terik, kilau, tempo, megah, pabrik, putar, terang, gerimis };
export const susun = (n: keyof typeof LAGU) => composePiece(LAGU[n]());
