/**
 * MUSIK EPISODE "Kenapa Indomaret Ada di Mana-Mana?": semua not ditulis sendiri untuk video ini, dimainkan instrumen buatan kode
 * (mesin musik skill `anidoodle`, Apache-2.0). Tanpa rekaman/sampel orang lain, tidak meniru jingle merek mana pun.
 * Motif "di-ma-na" (tiga not naik setengah-jatuh) menyamar: penyelidikan alien → duel koboi → jalan-jalan → mesin gudang → kemenangan → terang.
 */
import { composePiece, type ComposedChord, type Material } from "../compose";

const C = (voicing: string, bass: string): ComposedChord => ({ voicing, bass });
/** 96 bpm: mengendap-endap; birama 3 = angkasa. */
export const alien = (): Material => ({
  style: "jazz", title: "Misi rahasia", seed: 303, mood: "mischief", bpm: 96, key: "C", mode: "dorian", swing: 0.6, dyn: [0.55, 0.66], tail: 0.8, voices: { lead: "clarinet" }, levels: { lead: 3, chords: -2 },
  chords: {
    Cm9: C("[Eb3 G3 Bb3 D4]", "C2:1 Eb2:1 G2:1 Bb2:.67 G2:.33"), Ab7: C("[C3 Gb3 Bb3]", "Ab2:1 Gb2:1 Eb2:1 C2:1"),
    Db: C("[C3 F3 Ab3]", "Db2:1.67 Db2:.33 Ab2:1 F2:1"), G7: C("[B2 F3 Ab3]", "G2:1 F2:1 D2:1 B1:1"),
  },
  motifs: { dimana: "C4:.33 r:.67 Eb4:.33 r:.67 F#4:.67 F4:.33 r:1", dimana2: "C4:.33 r:.67 Eb4:.33 r:.67 G4:.67 Gb4:.33 F4:.67 Eb4:.33", terbang: "C5:.67 Eb5:.33 F#5:1.33 F5:.67 Eb5:1", terbang2: "Db5:.67 F5:.33 Ab5:1.33 G5:.67 F5:1", hap: "G4:.67 Ab4:.33 B4:.67 D5:.33 r:2" },
  grooves: { main: { family: "swing", density: 0.5, variation: 0.35 } },
  sections: [
    { kind: "verse", bars: 2, harmony: ["Cm9", "Ab7"], comp: "r:1.67 x:.33 r:1.67 x:.33", lead: ["dimana", "dimana2"], energy: 0.48 },
    { kind: "hook", bars: 4, harmony: ["Cm9", "Db", "Cm9", "G7"], comp: "r:.67 x:.33 r:1.67 x:.33 r:1", lead: ["terbang", "terbang2", "dimana2", "hap"], energy: 0.66 },
  ],
});
/** 143 bpm: duel koboi; birama 4 = dua toko berhadapan. */
export const duel = (): Material => ({
  style: "rock", title: "Duel depan-depanan", seed: 411, mood: "drive", bpm: 143, key: "C", mode: "aeolian", dyn: [0.6, 0.74], tail: 0.7, levels: { lead: 6, chords: -8 },
  chords: {
    Cm: C("[C3 G3 C4 Eb4]", "C2:.5 r:.25 C2:.25 C2:.5 r:.25 C2:.25 C2:.5 r:.25 C2:.25 G2:.5 r:.5"), Ab: C("[C3 Eb3 Ab3 C4]", "Ab1:.5 r:.25 Ab1:.25 Ab1:.5 r:.25 Ab1:.25 Ab1:.5 r:.25 Ab1:.25 Eb2:.5 r:.5"),
    Bb: C("[D3 F3 Bb3 D4]", "Bb1:.5 r:.25 Bb1:.25 Bb1:.5 r:.25 Bb1:.25 Bb1:.5 r:.25 Bb1:.25 F2:.5 r:.5"), G: C("[B2 G3 B3 D4]", "G2:.5 r:.25 G2:.25 G2:.5 r:.25 G2:.25 G2:.5 r:.25 G2:.25 D2:.5 r:.5"),
  },
  motifs: { tembak: "C5:.25 Eb5:.25 C5:.25 r:.25 G5:1 F5:.5 Eb5:.5 C5:1", tembak2: "Bb4:.25 D5:.25 Bb4:.25 r:.25 F5:1 Eb5:.5 D5:.5 Bb4:1", tatap: "G5:2 F#5:.5 F5:.5 Eb5:1", tatap2: "G4:.25 G4:.25 G4:.5 C5:1 Eb5:.5 D5:.5 B4:1" },
  grooves: { main: { family: "rock", density: 0.45, variation: 0.35 }, isi: { family: "rock", density: 0.7, variation: 0.4, fill: true } },
  sections: [
    { kind: "verse", bars: 3, harmony: ["Cm", "Bb", "G"], comp: "x:.5 r:1 x:.5 r:2", lead: ["tembak", "tembak2", "tatap2"], groove: "isi", energy: 0.62 },
    { kind: "drop", bars: 4, harmony: ["Cm", "Ab", "Bb", "G"], comp: "x:.75 x:.25 r:1 x:.5 r:1.5", lead: ["tatap", "tembak", "tembak2", "tatap2"], energy: 0.74 },
  ],
});
/** 112 bpm: jalan-jalan ringan; birama 3-6 makin capek; birama 7 terang lagi. */
export const jalan = (): Material => ({
  style: "playful", title: "Cari yang gampang", seed: 622, mood: "playful", bpm: 112, key: "C", mode: "major", swing: 0.56, dyn: [0.58, 0.68], tail: 0.8,
  chords: {
    C6: C("[G3 A3 C4 E4]", "C3:.5 r:.5 G2:.5 r:.5 C3:.5 r:.5 E3:.5 G3:.5"), F: C("[A3 C4 F4]", "F2:.5 r:.5 C3:.5 r:.5 F2:.5 r:.5 A2:.5 C3:.5"), G7: C("[G3 B3 F4]", "G2:.5 r:.5 D3:.5 r:.5 G2:.5 r:.5 A2:.5 B2:.5"),
    Am: C("[A3 C4 E4]", "A2:.5 r:1.5 E2:.5 r:1.5"), Dm: C("[A3 D4 F4]", "D3:.5 r:1.5 A2:.5 r:1.5"),
  },
  motifs: { dimana: "C5:.5 E5:.5 G5:1 F5:.5 E5:.5 r:1", dimana2: "A4:.5 C5:.5 F5:1 E5:.5 D5:.5 r:1", capek: "E4:.5 r:.5 G4:.5 r:.5 F#4:.5 F4:.5 r:1", capek2: "D4:.5 r:.5 F4:.5 r:.5 E4:.5 Eb4:.5 r:1", ceria: "G4:.5 C5:.5 E5:.5 G5:.5 A5:.5 G5:.5 E5:1" },
  grooves: { main: { family: "skip", density: 0.5, variation: 0.35 }, lari: { family: "bounce", density: 0.65, variation: 0.4, fill: true } },
  sections: [
    { kind: "verse", bars: 3, harmony: ["C6", "F", "G7"], comp: "r:.5 x:.25 r:.75 x:.25 r:.75 x:.25 r:1.25", lead: ["dimana", "dimana2", "ceria"], energy: 0.56 },
    { kind: "breakdown", bars: 2, harmony: ["Am", "Dm"], comp: "x:.25 r:3.75", lead: ["capek", "capek2"], energy: 0.44 },
    { kind: "drop", bars: 3, harmony: ["C6", "F", "G7"], comp: "r:.5 x:.25 r:.75 x:.25 r:.75 x:.25 r:.75 x:.25 r:.25", lead: ["dimana", "ceria", "dimana2"], groove: "lari", energy: 0.72 },
  ],
});
/** 110 bpm: tiga birama mengintip, lalu mesin gudang menyala. */
export const gudang = (): Material => ({
  style: "house", title: "Di balik papan nama", seed: 808, mood: "drive", bpm: 110, key: "C", mode: "aeolian", dyn: [0.55, 0.74], tail: 0.6,
  chords: {
    Cm9: C("[Eb4 G4 Bb4 D5]", "C2:.5 C2:.5 r:.5 C2:.5 C2:.5 C2:.5 r:.5 Eb2:.5"), Fm9: C("[Eb4 G4 Ab4 C5]", "r:.5 F2:.5 r:.5 F2:.5 r:.5 F2:.5 r:.5 C2:.5"),
    Ab: C("[Eb4 G4 Ab4 C5]", "r:.5 Ab1:.5 r:.5 Ab1:.5 r:.5 Ab1:.5 r:.5 Bb1:.5"), Bb: C("[D4 F4 Bb4 C5]", "r:.5 Bb1:.5 r:.5 Bb1:.5 r:.5 Bb1:.5 r:.5 D2:.5"),
  },
  motifs: { dimana: "C5:.25 r:.25 Eb5:.25 r:.25 G5:.75 F5:.25 Eb5:.5 r:1.5", ban: "C5:.25 G4:.25 Eb5:.25 G4:.25 C5:.25 G4:.25 F5:.25 G4:.25 Eb5:.25 G4:.25 D5:.25 G4:.25 C5:.5 r:.5" },
  grooves: { main: { family: "fourFloor", density: 0.55, variation: 0.3 }, naik: { family: "build", density: 0.5 } },
  sections: [
    { kind: "groove", bars: 2, harmony: ["Cm9", "Fm9"], comp: "r:.75 x:.25 r:3", lead: ["dimana", "r:4"], groove: null, energy: 0.44 },
    { kind: "build", bars: 1, harmony: ["Bb"], comp: "x:.25 r:.75 x:.25 r:.75 x:.25 r:.75 x:.25 r:.75", lead: ["D5:.5 F5:.5 Bb5:.5 D6:.5 F5:.25 Bb5:.25 D6:.25 F6:.25 r:1"], groove: "naik", energy: 0.62 },
    { kind: "drop", bars: 6, harmony: ["Cm9", "Fm9", "Ab", "Bb", "Cm9", "Ab"], comp: "r:.75 x:.25 r:.5 x:.5 r:.75 x:.25 r:.5 x:.5", lead: ["ban", "dimana", "ban", "dimana", "ban", "dimana"], energy: 0.74 },
  ],
});
/** 104 bpm: angka terus naik sampai DUA PULUH EMPAT RIBU. */
export const megah = (): Material => ({
  style: "drive", title: "Dua puluh empat ribu", seed: 244, mood: "triumph", bpm: 104, key: "C", mode: "major", dyn: [0.6, 0.8], tail: 0.6, levels: { lead: 4, chords: -2, arp: -2 },
  chords: {
    C: C("[G3 C4 E4 G4]", "C2:.5 C2:.5 C2:.5 C2:.5 C2:.5 C2:.5 G2:.5 C2:.5"), F: C("[F3 A3 C4 G4]", "F2:.5 F2:.5 F2:.5 F2:.5 F2:.5 F2:.5 C2:.5 F2:.5"),
    Am: C("[E3 A3 C4 E4]", "A1:.5 A1:.5 A1:.5 A1:.5 A1:.5 A1:.5 E2:.5 A1:.5"), G: C("[G3 B3 D4 G4]", "G2:.5 G2:.5 G2:.5 G2:.5 G2:.5 G2:.5 D2:.5 G2:.5"),
  },
  motifs: { dimana: "C5:.5 E5:.5 G5:1.5 F5:.5 E5:1", naik: "A4:.5 C5:.5 F5:1.5 E5:.5 D5:1", puncak: "G5:.5 A5:.5 B5:.5 D6:.5 G5:.25 A5:.25 B5:.25 D6:.25 G6:1", kunci: "G4:.25 C5:.25 E5:.25 C5:.25 G4:.25 C5:.25 E5:.25 C5:.25 G4:.25 C5:.25 E5:.25 C5:.25 G4:.25 C5:.25 E5:.25 C5:.25" },
  grooves: { main: { family: "fourFloor", density: 0.5, variation: 0.3 }, naik: { family: "build", density: 0.7 } },
  sections: [
    { kind: "hook", bars: 4, harmony: ["C", "F", "Am", "F"], comp: "x:1.5 x:1.5 x:1", arp: ["kunci"], loopLines: true, lead: ["dimana", "naik", "dimana", "naik"], energy: 0.66 },
    { kind: "build", bars: 1, harmony: ["G"], comp: "x:.5 x:.5 x:.5 x:.5 x:.5 x:.5 x:1", lead: ["puncak"], groove: "naik", energy: 0.78 },
  ],
});
/** 102 bpm: kemudahan; ringan dan terang, 8 birama. */
export const terang = (): Material => ({
  style: "drive", title: "Menjual kemudahan", seed: 517, mood: "hopeful", bpm: 102, key: "C", mode: "major", dyn: [0.54, 0.7], tail: 0.8, levels: { lead: 3, chords: -2, arp: -4 },
  chords: {
    F: C("[F3 A3 C4 E4]", "F2:.5 r:.5 F2:.5 F2:.5 r:.5 F2:.5 C2:.5 F2:.5"), G: C("[G3 B3 D4 E4]", "G2:.5 r:.5 G2:.5 G2:.5 r:.5 G2:.5 D2:.5 G2:.5"),
    Em: C("[G3 B3 D4 E4]", "E2:.5 r:.5 E2:.5 E2:.5 r:.5 E2:.5 B1:.5 E2:.5"), Am: C("[E3 A3 C4 G4]", "A1:.5 r:.5 A1:.5 A1:.5 r:.5 A1:.5 E2:.5 A1:.5"),
  },
  motifs: { dimana: "C5:.5 E5:.5 G5:.5 r:.5 F5:.5 E5:.5 C5:1", jawab: "B4:.5 D5:.5 G5:.5 r:.5 E5:.5 D5:.5 B4:1", kunci: "C5:.25 E5:.25 G5:.25 E5:.25 C5:.25 E5:.25 G5:.25 E5:.25 C5:.25 E5:.25 G5:.25 E5:.25 C5:.25 E5:.25 G5:.25 E5:.25" },
  grooves: { main: { family: "fourFloor", density: 0.38, variation: 0.25 } },
  sections: [
    { kind: "verse", bars: 4, harmony: ["F", "G", "Em", "Am"], comp: "x:1.5 r:2.5", lead: ["dimana", "jawab", "dimana", "r:4"], energy: 0.5 },
    { kind: "hook", bars: 4, harmony: ["F", "G", "Em", "Am"], comp: "x:1.5 x:1.5 x:1", arp: ["kunci"], loopLines: true, lead: ["dimana", "jawab", "dimana", "jawab"], energy: 0.66 },
  ],
});
/** 94 bpm: warung sore; berhenti sebelum pemiliknya menjawab. Birama 3 = jingle penutup. */
export const warung = (): Material => ({
  style: "playful", title: "Warung Berkah", seed: 190, mood: "playful", bpm: 94, key: "C", mode: "major", swing: 0.6, dyn: [0.52, 0.66], tail: 1.6,
  chords: { C6: C("[G3 A3 C4 E4]", "C3:.5 r:.5 G2:.5 r:.5 C3:.5 r:.5 G2:.5 r:.5"), G7: C("[G3 B3 F4]", "G2:.5 r:.5 D3:.5 r:.5 G2:.5 r:.5 B2:.5 r:.5"), Akhir: C("[G3 C4 E4 A4]", "C3:.5 r:.5 G2:.5 r:.5 C3:1 r:1") },
  motifs: { sore: "E4:.5 G4:.5 C5:.5 A4:.5 G4:.5 E4:.5 r:1", tanya: "D4:.5 F4:.5 B4:.5 A4:.5 G4:.5 r:1.5", lho: "C5:.5 E5:.5 G5:.5 r:.5 F#5:.25 G5:.75 C6:1" },
  grooves: { main: { family: "skip", density: 0.4, variation: 0.3 } },
  sections: [
    { kind: "verse", bars: 2, harmony: ["C6", "G7"], comp: "r:.5 x:.25 r:.75 x:.25 r:.75 x:.25 r:1.25", lead: ["sore", "tanya"], energy: 0.46 },
    { kind: "hook", bars: 1, harmony: ["Akhir"], comp: "x:.25 r:.75 x:.25 r:.75 x:1 r:1", lead: ["lho"], energy: 0.62 },
  ],
});
export const LAGU = { alien, duel, jalan, gudang, megah, terang, warung };
export const susun = (n: keyof typeof LAGU) => composePiece(LAGU[n]());
