/**
 * MUSIK EPISODE "Perang yang Tidak Ada Pemenangnya": semua not ditulis sendiri untuk video ini,
 * dimainkan instrumen buatan kode (mesin musik skill `anidoodle`, Apache-2.0). Tanpa rekaman/sampel orang lain.
 * Satu motif "tok-tok gerobak" (dua ketukan pendek lalu lompat naik) dipakai di semua bagian:
 * riang di pasar, berebut di tengah, lesu saat terjebak, lalu jadi bas licik milik tukang es.
 */
import { composePiece, type ComposedChord, type Material } from "../compose";

const C = (voicing: string, bass: string): ComposedChord => ({ voicing, bass });
/** bas per birama: nama akor memakai garis basnya sendiri, birama berakor dua ditulis langsung */
const bas = (k: Material["chords"], ...b: string[]) => b.map((x) => k[x]?.bass ?? x);
const F: Material["chords"] = {
  F6: C("[A3 C4 D4 F4]", "F2:.5 r:.5 C3:.5 r:.5 F2:.5 r:.5 A2:.5 C3:.5"),
  Dm7: C("[A3 C4 D4 F4]", "D2:.5 r:.5 A2:.5 r:.5 D3:.5 r:.5 C3:.5 A2:.5"),
  Gm7: C("[Bb3 D4 F4]", "G2:.5 r:.5 D3:.5 r:.5 G2:.5 r:.5 Bb2:.5 B2:.5"),
  C7: C("[Bb3 C4 E4]", "C3:.5 r:.5 G2:.5 r:.5 C3:.5 r:.5 G2:.5 E2:.5"),
  Bb: C("[Bb3 D4 F4]", "Bb2:.5 r:.5 F2:.5 r:.5 Bb2:.5 r:.5 D3:.5 C3:.5"),
  A7: C("[G3 C#4 E4]", "A2:.5 r:.5 E2:.5 r:.5 A2:.5 r:.5 C#3:.5 E3:.5"),
  G7: C("[F3 B3 D4]", "G2:.5 r:.5 D3:.5 r:.5 G2:.5 r:.5 B2:.5 D3:.5"),
  Dm: C("[A3 D4 F4]", "D2:1 r:1 A2:.5 r:1.5"),
  Eb: C("[Bb3 Eb4 G4]", "Eb2:1 r:1 Bb2:.5 r:1.5"),
  Gm: C("[Bb3 D4 G4]", "G2:1 r:1 D3:.5 r:1.5"),
};
const M: Record<string, string> = {
  tok: "C5:.25 r:.25 C5:.25 r:.25 F5:.5 D5:.5 r:.5 C5:.5 A4:1",
  jawab: "r:.5 G4:.5 Bb4:.25 r:.25 D5:.5 C5:.5 Bb4:.5 G4:1",
  tokNaik: "D5:.25 r:.25 D5:.25 r:.25 A5:.5 F5:.5 r:.5 D5:.5 C5:1",
  pulang: "r:.5 E5:.5 G5:.25 r:.25 E5:.5 F5:1 r:1",
  jinjit: "D4:.25 r:.75 D4:.25 r:.75 A4:.5 G4:.5 r:1",
  jinjit2: "D4:.25 r:.75 D4:.25 r:.75 Bb4:.5 A4:.5 r:1",
  tanya: "r:1 E4:.5 G4:.5 r:.5 C#5:.5 r:1",
};
/** 0,0 dtk. 116 bpm: 5 birama pasar pagi, 5 birama gerobak misterius, 6 birama pelanggan terbagi dua. */
export const pasar = (): Material => ({
  style: "playful", title: "Pasar pagi", seed: 611, mood: "playful", bpm: 116, key: "F", mode: "major", swing: 0.56, dyn: [0.6, 0.62], tail: 1,
  chords: F, motifs: M,
  grooves: { main: { family: "skip", density: 0.42, variation: 0.3 }, main2: { family: "skip", density: 0.5, variation: 0.4, fill: true } },
  sections: [
    { kind: "hook", bars: 5, harmony: ["F6", "Gm7", "Bb", "C7 F6", "F6"], bass: bas(F, "F6", "Gm7", "Bb", "C3:.5 r:.5 G2:.5 E2:.5 F2:.5 r:.5 C3:.5 r:.5", "F6"), comp: "r:.5 x:.25 r:.75 x:.25 r:.75 x:.25 r:1.25", lead: ["tok", "jawab", "tokNaik", "pulang", "tok"], energy: 0.55 },
    { kind: "breakdown", bars: 5, harmony: ["Dm", "Dm", "Gm", "Eb", "A7"], comp: "x:.25 r:3.75", lead: ["jinjit", "jinjit2", "r:1 G4:.5 Bb4:.5 r:.5 D5:.5 r:1", "Eb4:.25 r:.75 Eb4:.25 r:.75 Bb4:.5 G4:.5 r:1", "tanya"], energy: 0.4 },
    { kind: "verse", bars: 6, harmony: ["F6", "Dm7", "Gm7", "C7", "Bb C7", "F6"], bass: bas(F, "F6", "Dm7", "Gm7", "C7", "Bb2:.5 r:.5 D3:.5 r:.5 C3:.5 r:.5 G2:.5 E2:.5", "F6"), comp: "r:.5 x:.25 r:.75 x:.25 r:.75 x:.25 r:1.25", lead: ["tok", "r:4", "tokNaik", "r:4", "D5:.25 r:.25 D5:.25 r:.25 G5:.5 E5:.5 r:.5 D5:.5 C5:1", "F5:.5 r:3.5"], counter: ["r:4", "r:2 F5:.5 E5:.5 D5:.5 C5:.5", "r:4", "r:2 G5:.5 E5:.5 C5:.5 Bb4:.5", "r:4", "r:1 A5:.5 C6:.5 r:2"], groove: "main2", energy: 0.5 },
  ],
});
/** 34,67 dtk. 120 bpm: 6 birama ide → 2 birama spanduk pertama (tepat di spanduk) → 4 birama tetangga berpikir → 4 birama perang. */
export const ide = (): Material => ({
  style: "playful", title: "Gratis es teh", seed: 877, mood: "playful", bpm: 120, key: "F", mode: "major", swing: 0.54, dyn: [0.58, 0.7], tail: 1,
  chords: F, motifs: M,
  grooves: { main: { family: "skip", density: 0.6, variation: 0.35 }, build: { family: "build", density: 0.35 } },
  sections: [
    { kind: "verse", bars: 4, harmony: ["Bb", "C7", "Dm7", "G7"], comp: "x:.25 r:1.25 x:.25 r:.75 x:.25 r:1.25", lead: ["r:4", "C5:.25 r:.25 C5:.25 r:.25 E5:.5 G5:.5 r:2", "r:4", "D5:.25 r:.25 D5:.25 r:.25 F5:.5 B5:.5 r:2"], energy: 0.4 },
    { kind: "build", bars: 2, harmony: ["Gm7", "C7"], comp: "x:.25 r:.75 x:.25 r:.75 x:.25 r:.75 x:.25 r:.75", lead: ["r:2 G4:.5 Bb4:.5 D5:.5 F5:.5", "E5:.5 G5:.5 Bb5:.5 r:.5 C6:.5 r:1.5"], energy: 0.5 },
    { kind: "drop", bars: 2, harmony: ["F6", "Bb C7"], bass: bas(F, "F6", "Bb2:.5 r:.5 D3:.5 r:.5 C3:.5 r:.5 G2:.5 E2:.5"), comp: "r:.5 x:.25 r:.75 x:.25 r:.75 x:.25 r:.75 x:.25 r:.25", lead: ["F5:.25 r:.25 F5:.25 r:.25 C6:.5 A5:.5 r:.5 F5:.5 D5:1", "r:.5 F5:.5 G5:.25 r:.25 E5:.5 F5:.5 r:1.5"], counter: ["r:2 A5:.5 r:.5 C6:.5 r:.5", "r:4"], energy: 0.72 },
    { kind: "breakdown", bars: 4, harmony: ["Dm", "Eb", "Gm", "A7"], comp: "x:.25 r:3.75", lead: ["jinjit", "Eb4:.25 r:.75 Eb4:.25 r:.75 Bb4:.5 G4:.5 r:1", "G4:.25 r:.75 G4:.25 r:.75 D5:.5 Bb4:.5 r:1", "tanya"], energy: 0.42 },
    { kind: "drop", bars: 4, harmony: ["F6", "Dm7", "Bb", "C7"], comp: "r:.5 x:.25 r:.75 x:.25 r:.75 x:.25 r:.75 x:.25 r:.25", lead: ["F5:.25 r:.25 F5:.25 r:.25 C6:.5 A5:.5 r:.5 F5:.5 D5:1", "r:4", "D5:.25 r:.25 D5:.25 r:.25 Bb5:.5 G5:.5 r:.5 F5:.5 D5:1", "r:4"], counter: ["r:4", "F5:.25 r:.25 F5:.25 r:.25 A5:.5 D6:.5 r:.5 C6:.5 A5:1", "r:4", "E5:.25 r:.25 E5:.25 r:.25 G5:.5 C6:.5 r:.5 Bb5:.5 G5:1"], energy: 0.66 },
  ],
});
/** 66,87 dtk. 104 bpm, D minor: mesin yang jalan terus tapi capek. 10 birama. */
const T: Material["chords"] = {
  Dm: C("[A3 D4 F4]", "D2:.5 r:.5 A2:.5 r:.5 D2:.5 r:.5 A2:.5 r:.5"),
  Gm: C("[Bb3 D4 G4]", "G2:.5 r:.5 D2:.5 r:.5 G2:.5 r:.5 D2:.5 r:.5"),
  A7: C("[G3 C#4 E4]", "A2:.5 r:.5 E2:.5 r:.5 A2:.5 r:.5 C#3:.5 r:.5"),
  Bb: C("[Bb3 D4 F4]", "Bb2:.5 r:.5 F2:.5 r:.5 Bb2:.5 r:.5 A2:.5 r:.5"),
};
export const terjebak = (): Material => ({
  style: "playful", title: "Terjebak berdua", seed: 1312, mood: "mischief", bpm: 104, key: "D", mode: "harmonicMinor", swing: 0.5, dyn: [0.5, 0.55], tail: 1,
  voices: { bass: "tuba" }, levels: { perc: -7 },
  chords: T,
  motifs: {
    berat: "D5:.25 r:.25 D5:.25 r:.25 A4:.5 F4:.5 r:.5 E4:.5 D4:1", beratG: "G4:.25 r:.25 G4:.25 r:.25 D5:.5 Bb4:.5 r:.5 A4:.5 G4:1",
    keluh: "r:1 C#5:.5 E5:.5 D5:1 r:1", mikir: "r:1.5 F4:.5 A4:.5 r:.5 G4:.5 r:.5",
  },
  grooves: { main: { kick: ["C4:1 r:1 C4:1 r:1"], perc: ["r:.5 C4:.5 r:.5 C4:.5 r:.5 C4:.5 r:.5 C4:.5"] } },
  sections: [
    { kind: "verse", bars: 6, harmony: ["Dm", "Gm", "A7", "Dm", "Bb", "A7"], comp: "r:.5 x:.25 r:.75 x:.25 r:.75 x:.25 r:.75 x:.25 r:.25", lead: ["berat", "mikir", "r:4", "berat", "r:4", "keluh"], energy: 0.42 },
    { kind: "verse", bars: 4, harmony: ["Gm", "Dm", "Bb A7", "Dm"], bass: bas(T, "Gm", "Dm", "Bb2:.5 r:.5 F2:.5 r:.5 A2:.5 r:.5 E2:.5 r:.5", "Dm"), comp: "r:.5 x:.25 r:.75 x:.25 r:.75 x:.25 r:.75 x:.25 r:.25", lead: ["beratG", "r:4", "F4:.25 r:.25 F4:.25 r:.25 E4:.5 C#4:.5 r:2", "D4:.5 r:3.5"], energy: 0.46 },
  ],
});
/** 89,87 dtk. 97 bpm, D dorian: pola marimba yang saling mengunci, satu lapis bertambah pelan-pelan. 8 birama. */
export const teori = (): Material => ({
  style: "minimalist", title: "Papan pilihan", seed: 2026, mood: "curious", bpm: 97, key: "D", mode: "dorian", dyn: [0.5, 0.55], tail: 1.8,
  chords: {
    Dm9: C("[D4 A4 E5]", "D3:2 A2:2"), G: C("[D4 G4 B4]", "G2:2 D3:2"), Am: C("[C4 E4 A4]", "A2:2 E3:2"), Dsus: C("[D4 G4 A4]", "D3:4"),
  },
  motifs: {
    kunciA: "D4:.25 r:.25 D4:.25 r:.25 A4:.5 E4:.5 r:.25 A4:.25 E4:.5 F4:.5 A4:.5", kunciB: "D4:.25 r:.25 D4:.25 r:.25 B4:.5 G4:.5 r:.25 B4:.25 G4:.5 A4:.5 B4:.5",
    kunciC: "C4:.25 r:.25 C4:.25 r:.25 A4:.5 E4:.5 r:.25 A4:.25 E4:.5 G4:.5 E4:.5",
    kamuDia: "r:2 E5:.5 F5:.5 D5:1", balas: "r:2 B4:.5 D5:.5 G5:1", turunTangga: "A5:.5 G5:.5 E5:1 r:.5 D5:.5 C5:1",
  },
  sections: [
    { kind: "intro", bars: 2, harmony: ["Dm9", "G"], comp: "x:.5 r:3.5", arp: ["kunciA", "kunciB"], energy: 0.42 },
    { kind: "groove", bars: 4, harmony: ["Dm9", "G", "Am", "G"], comp: "x:.5 r:3.5", arp: ["kunciA", "kunciB", "kunciC", "kunciB"], lead: ["kamuDia", "balas", "kamuDia", "r:4"], groove: null, energy: 0.5 },
    { kind: "groove", bars: 2, harmony: ["Am", "Dsus"], comp: "x:.5 r:3.5", arp: ["kunciC", "D4:.25 r:.25 D4:.25 r:.25 A4:.5 G4:.5 D4:.5 r:1.5"], lead: ["turunTangga", "D5:2 r:2"], groove: null, energy: 0.48 },
  ],
});
/** 112,55 dtk. 104 bpm, swing D minor: langkah orang yang diam-diam menang. 8 birama, berhenti mendadak tepat di "Tukang es batu". */
const J: Material["chords"] = {
  Dm9: C("[F3 C4 E4]", "D2:1 F2:1 A2:1 C3:.67 A2:.33"), G13: C("[F3 B3 E4]", "G2:1 B2:1 D3:1 C#3:1"),
 A7b9: C("[C#3 G3 Bb3]", "A2:1 G2:1 E2:1 C#2:1"),
 Em7b5: C("[D3 G3 Bb3]", "E2:1 G2:1 Bb2:1 E2:1"),
};
export const jalan = (): Material => ({
  style: "jazz", title: "Jalan ke rumah tingkat", seed: 404, mood: "mischief", bpm: 104, key: "D", mode: "dorian", swing: 0.64, dyn: [0.5, 0.62], tail: 1.4,
  chords: J, voices: { lead: "clarinet" }, levels: { lead: 3, chords: -3, bass: -1 },
  motifs: {
    licik: "D4:.33 r:.67 D4:.33 r:.67 A4:.67 F4:.33 r:1", licik2: "r:.67 E4:.33 G4:.67 A4:.33 B4:1 r:1", licik3: "D4:.33 r:.67 D4:.33 r:.67 C5:.67 A4:.33 r:.67 G4:.33", mendekat: "A4:.67 Bb4:.33 G4:.67 E4:.33 C#4:1 r:1",
  },
  grooves: { main: { family: "swing", density: 0.4, variation: 0.3 } },
  sections: [
    { kind: "verse", bars: 4, harmony: ["Dm9", "G13", "Dm9", "G13"], bass: bas(J, "D2:1 F2:1 A2:1 F2:1", "G13", "D2:1 A2:1 D3:1 A2:1", "G2:1 A2:1 B2:1 C3:1"), comp: "r:1.67 x:.33 r:1.67 x:.33", lead: ["licik", "licik2", "licik3", "r:4"], energy: 0.5 },
    { kind: "verse", bars: 4, harmony: ["Dm9", "G13", "Dm9", "A7b9"], bass: bas(J, "D2:1 F2:1 A2:1 D3:1", "G13", "D2:1 D2:1 D2:1 D2:1", "A7b9"), comp: ["r:1.67 x:.33 r:2", "r:1.67 x:.33 r:2", "x:.33 r:3.67", "x:.33 r:3.67"], lead: ["r:4", "licik", "r:4", "mendekat"], energy: 0.5 },
  ],
});
/** 138,8 dtk. 100 bpm: senyum pelan, lalu satu hentakan tepat saat tulisan "Bersambung." muncul. */
export const senyum = (): Material => ({
  style: "jazz", title: "Bersambung", seed: 1405, mood: "mischief", bpm: 100, key: "D", mode: "dorian", swing: 0.64, dyn: [0.5, 0.7], tail: 2.4,
  chords: { ...J, Akhir: C("[F3 A3 C4]", "D2:.67 r:3.33") }, voices: { lead: "clarinet" }, levels: { lead: 4, chords: -7, bass: -4, kick: 3, hat: 3 },
  grooves: { main: { family: "swing", density: 0.35, variation: 0.2 } },
  sections: [
    { kind: "verse", bars: 2, harmony: ["Dm9", "Em7b5 A7b9"], bass: bas(J, "Dm9", "E2:1 G2:1 A2:1 C#2:1"), comp: "r:4", lead: ["D4:.33 r:.67 D4:.33 r:.67 A4:.67 F4:.33 r:1", "D4:.33 r:.67 D4:.33 r:.67 C#5:.67 A4:.33 r:1"], energy: 0.5 },
    { kind: "outro", bars: 1, harmony: ["Akhir"], comp: "x:.67 r:3.33", lead: ["D5:.67 r:3.33"], energy: 0.7 },
  ],
});
export const LAGU = { pasar, ide, terjebak, teori, jalan, senyum };
export const susun = (n: keyof typeof LAGU) => composePiece(LAGU[n]());
