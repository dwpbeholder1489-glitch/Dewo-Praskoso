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
const q8 = (a: string, b = a) => `${a}:.5 r:.5 ${b}:.5 r:.5 ${a}:.5 r:.5 ${b}:.5 r:.5`;
/** 126 bpm: motor yang sama lagi, peta menyala, cita-cita si motor. */
export const kejar = (): Material => ({
  style: "house", title: "Motor yang sama", seed: 515, mood: "playful", bpm: 126, key: "C", mode: "dorian", dyn: [0.56, 0.76], tail: 0.5, levels: { lead: 3 },
  chords: { Cm: C("[Eb4 G4 Bb4]", "C2:.5 C2:.5 r:.5 C2:.5 C2:.5 C2:.5 r:.5 G2:.5"), F: C("[F4 A4 C5]", "F2:.5 F2:.5 r:.5 F2:.5 F2:.5 F2:.5 r:.5 C2:.5"), Bb: C("[F4 Bb4 D5]", "Bb1:.5 Bb1:.5 r:.5 Bb1:.5 Bb1:.5 Bb1:.5 r:.5 D2:.5") },
  motifs: { curiga: "G5:.25 r:.25 Ab5:.25 r:.25 A5:.5 r:.5 C6:.25 B5:.75 r:1", lari: "C5:.25 Eb5:.25 G5:.25 Eb5:.25 F5:.25 A5:.25 C6:.25 A5:.25 G5:.25 Eb5:.25 C5:.25 Eb5:.25 D5:.5 Bb4:.5" },
  grooves: { main: { family: "fourFloor", density: 0.55, variation: 0.35 } },
  sections: [{ kind: "drop", bars: 9, harmony: ["Cm", "F", "Bb", "Cm", "F", "Bb", "Cm", "F", "Cm"], comp: "r:.75 x:.25 r:.5 x:.5 r:.75 x:.25 r:.5 x:.5", lead: ["curiga", "lari", "lari", "curiga", "lari", "lari", "curiga", "lari", "curiga"], energy: 0.72 }],
});
/** 96 bpm: gang kampung, dua orang yang tidak saling tahu; birama 9 = akhirnya bertemu. */
export const gang = (): Material => ({
  style: "playful", title: "Dua masalah", seed: 96, mood: "mischief", bpm: 96, key: "C", mode: "major", swing: 0.6, dyn: [0.5, 0.68], tail: 0.6, voices: { lead: "pluck" }, levels: { lead: 2 },
  chords: { C6: C("[G3 A3 C4 E4]", q8("C3", "G2")), A7: C("[G3 C#4 E4]", q8("A2", "E2")), Dm: C("[A3 D4 F4]", q8("D3", "A2")), G7: C("[G3 B3 F4]", q8("G2", "D3")), F: C("[A3 C4 F4]", "F2:.5 F3:.5 F2:.5 F3:.5 G2:.5 G3:.5 G2:.5 G3:.5"), Cc: C("[G3 C4 E4 G4]", "C3:.5 G2:.5 C3:.5 G2:.5 C3:1 r:1") },
  motifs: { santai: "E5:.5 G5:.5 A5:.5 G5:.5 E5:.5 C5:.5 r:1", curiga: "G4:.5 Ab4:.5 A4:.5 r:.5 C5:.5 B4:.5 r:1", kantuk: "F5:.5 E5:.5 D5:1 r:2", tanya: "B4:.5 D5:.5 F5:.5 r:.5 Ab5:.5 r:1.5", dor: "C5:.25 E5:.25 G5:.25 C6:.25 E6:.5 C6:.5 D6:.5 B5:.5 C6:1" },
  grooves: { main: { family: "skip", density: 0.4, variation: 0.3 }, ramai: { family: "bounce", density: 0.66, variation: 0.4, fill: true } },
  sections: [
    { kind: "verse", bars: 6, harmony: ["C6", "A7", "Dm", "G7", "C6", "G7"], comp: "r:.5 x:.25 r:.75 x:.25 r:.75 x:.25 r:1.25", lead: ["santai", "curiga", "kantuk", "tanya", "curiga", "tanya"], energy: 0.46 },
    { kind: "drop", bars: 2, harmony: ["F", "Cc"], comp: "x:.5 r:.5 x:.25 r:.75 x:.5 r:.5 x:.25 r:.75", lead: ["dor", "dor"], groove: "ramai", energy: 0.72 },
  ],
});
/** 132 bpm: kantor 2010, telepon berdering makin gila. */
export const telepon = (): Material => ({
  style: "jazz", title: "Pusat panggilan", seed: 2010, mood: "playful", bpm: 132, key: "C", mode: "major", swing: 0.58, dyn: [0.54, 0.76], tail: 0.4, voices: { lead: "clarinet" }, levels: { lead: 2 },
  chords: { C6: C("[E3 G3 A3 D4]", "C2:1 E2:1 G2:1 A2:1"), A7: C("[G3 C#4 E4]", "A1:1 C#2:1 E2:1 G2:1"), D9: C("[F#3 A3 C4 E4]", "D2:1 F#2:1 A2:1 C3:1"), G7: C("[F3 B3 E4]", "G1:1 B1:1 D2:1 F2:1") },
  motifs: { dering: "E5:.25 F5:.25 E5:.25 F5:.25 E5:.25 F5:.25 E5:.5 r:2", swing: "G5:.5 E5:.5 C5:.5 D5:.5 E5:.5 G4:.5 A4:1", curiga: "G4:.5 Ab4:.5 A4:.5 C5:.5 B4:.5 A4:.5 G4:1", panik: "C6:.25 B5:.25 Bb5:.25 A5:.25 Ab5:.25 G5:.25 F#5:.25 F5:.25 E5:.25 F5:.25 F#5:.25 G5:.25 Ab5:.25 A5:.25 Bb5:.25 B5:.25" },
  grooves: { main: { family: "swing", density: 0.55, variation: 0.35 }, ramai: { family: "swing", density: 0.78, variation: 0.45, fill: true } },
  sections: [
    { kind: "verse", bars: 9, harmony: ["C6", "A7", "D9", "G7", "C6", "A7", "D9", "G7", "C6"], comp: "r:.5 x:.25 r:1.25 x:.25 r:1.75", lead: ["swing", "curiga", "swing", "dering", "swing", "curiga", "dering", "swing", "dering"], energy: 0.56 },
    { kind: "drop", bars: 5, harmony: ["A7", "D9", "G7", "C6", "G7"], comp: "x:.25 r:.75 x:.25 r:.75 x:.25 r:.75 x:.25 r:.75", lead: ["panik", "swing", "panik", "dering", "panik"], groove: "ramai", energy: 0.76 },
  ],
});
/** 118 bpm: nama itu… (1 birama genderang) → sorak pengungkapan → jaringan tumbuh lapis demi lapis. */
export const jaring = (): Material => ({
  style: "drive", title: "Makin banyak, makin ramai", seed: 2015, mood: "triumph", bpm: 118, key: "C", mode: "major", dyn: [0.56, 0.84], tail: 0.6, levels: { lead: 3, chords: -2, arp: -3 },
  chords: { G: C("[G3 B3 D4 G4]", "G2:.5 G2:.5 G2:.5 G2:.5 G2:.5 G2:.5 G2:.5 G2:.5"), C: C("[G3 C4 E4 G4]", "C2:.5 C2:.5 C2:.5 C2:.5 C2:.5 C2:.5 G2:.5 C2:.5"), F: C("[F3 A3 C4 G4]", "F2:.5 F2:.5 F2:.5 F2:.5 F2:.5 F2:.5 C2:.5 F2:.5"), Am: C("[E3 A3 C4 G4]", "A1:.5 A1:.5 A1:.5 A1:.5 A1:.5 A1:.5 E2:.5 A1:.5") },
  motifs: { naik: "G4:.5 Ab4:.5 A4:.5 B4:.5 C5:.5 D5:.5 E5:.5 F#5:.5", sorak: "G5:.5 A5:.5 C6:1 E6:.5 D6:.5 C6:1", sorak2: "A5:.5 C6:.5 A5:.5 G5:.5 E5:1 G5:1", titik: "C5:.25 r:.25 G5:.25 r:.25 E5:.25 r:.75 A5:.25 r:.25 G5:.25 r:1.25", jalan: "E5:.5 F5:.5 G5:.5 C6:.5 B5:.5 G5:.5 A5:1", kunci: "C5:.25 E5:.25 G5:.25 E5:.25 C5:.25 E5:.25 G5:.25 E5:.25 C5:.25 E5:.25 G5:.25 E5:.25 C5:.25 E5:.25 G5:.25 E5:.25" },
  grooves: { main: { family: "fourFloor", density: 0.42, variation: 0.3 }, naik: { family: "build", density: 0.7 }, ramai: { family: "fourFloor", density: 0.7, variation: 0.4 } },
  sections: [
    { kind: "build", bars: 1, harmony: ["G"], comp: "r:4", lead: ["naik"], groove: "naik", energy: 0.6 },
    { kind: "hook", bars: 3, harmony: ["C", "F", "C"], comp: "x:1.5 x:1.5 x:1", arp: ["kunci"], loopLines: true, lead: ["sorak", "sorak2", "sorak"], groove: "ramai", energy: 0.8 },
    { kind: "groove", bars: 5, harmony: ["Am", "F", "C", "G", "Am"], comp: "x:.5 r:1 x:.5 r:2", lead: ["titik", "r:4", "titik", "jalan", "titik"], energy: 0.5 },
    { kind: "verse", bars: 4, harmony: ["F", "C", "G", "Am"], comp: "x:1.5 r:2.5", arp: ["kunci"], loopLines: true, lead: ["jalan", "titik", "jalan", "titik"], energy: 0.62 },
    { kind: "build", bars: 1, harmony: ["G"], comp: "x:.25 r:.75 x:.25 r:.75 x:.25 r:.75 x:.25 r:.75", lead: ["naik"], groove: "naik", energy: 0.7 },
    { kind: "hook", bars: 6, harmony: ["C", "Am", "F", "G", "F", "C"], comp: "x:1.5 x:1.5 x:1", arp: ["kunci"], loopLines: true, lead: ["sorak", "jalan", "sorak2", "sorak", "jalan", "sorak"], groove: "ramai", energy: 0.84 },
  ],
});
/** 92 bpm: malam, lingkaran besar di langit. */
export const langit = (): Material => ({
  style: "drive", title: "Bukan sekadar aplikasi", seed: 929, mood: "hopeful", bpm: 92, key: "C", mode: "major", dyn: [0.5, 0.74], tail: 1.4, levels: { lead: 3, chords: -1, arp: -3 },
  chords: { Fm9: C("[F3 A3 C4 E4 G4]", "F2:2 C2:2"), G: C("[G3 B3 D4 E4]", "G2:2 D2:2"), Am: C("[E3 A3 C4 G4]", "A1:2 E2:2"), C: C("[G3 C4 E4 D5]", "C2:2 G2:2") },
  motifs: { luas: "G5:1.5 A5:.5 C6:2", luas2: "B5:1 A5:.5 G5:.5 E5:2", kunci: "C5:.5 G5:.5 E5:.5 G5:.5 D5:.5 G5:.5 E5:.5 G5:.5" },
  grooves: { main: { family: "fourFloor", density: 0.22, variation: 0.2 }, ramai: { family: "fourFloor", density: 0.5, variation: 0.3 } },
  sections: [
    { kind: "verse", bars: 4, harmony: ["Am", "Fm9", "C", "G"], comp: "x:4", arp: ["kunci"], loopLines: true, lead: ["luas", "luas2", "luas", "luas2"], energy: 0.46 },
    { kind: "hook", bars: 2, harmony: ["Fm9", "C"], comp: "x:2 x:2", arp: ["kunci"], loopLines: true, lead: ["luas", "luas"], groove: "ramai", energy: 0.72 },
  ],
});
/** 100 bpm: duduk di kotak, lalu kambing datang; birama 8 = jingle penutup. */
export const kambing = (): Material => ({
  style: "playful", title: "Akun mitra", seed: 404, mood: "mischief", bpm: 100, key: "C", mode: "major", swing: 0.62, dyn: [0.48, 0.66], tail: 1.6, voices: { lead: "pluck" },
  chords: { Cm: C("[G3 C4 Eb4]", q8("C3", "G2")), C6: C("[G3 A3 C4 E4]", q8("C3", "G2")), Ab: C("[Ab3 C4 Eb4]", q8("Ab2", "Eb2")), G7: C("[G3 B3 F4]", q8("G2", "D3")), Akhir: C("[G3 C4 E4 A4]", "C3:.5 r:.5 G2:.5 r:.5 C3:1 r:1") },
  motifs: { curiga: "G4:.25 r:.25 Ab4:.25 r:.25 A4:.5 r:.5 C5:.25 B4:.75 r:1", mikir: "E5:.5 r:.5 C5:.5 r:.5 A4:.5 r:1.5", embek: "Eb5:.25 D5:.25 Eb5:.25 D5:.25 Eb5:.25 D5:.25 C5:.5 r:2", lho: "C5:.5 E5:.5 G5:.5 r:.5 F#5:.25 G5:.75 C6:1" },
  grooves: { main: { family: "skip", density: 0.34, variation: 0.3 } },
  sections: [
    { kind: "verse", bars: 7, harmony: ["Cm", "C6", "Ab", "G7", "Cm", "Ab", "G7"], comp: "r:.5 x:.25 r:.75 x:.25 r:.75 x:.25 r:1.25", lead: ["curiga", "mikir", "curiga", "mikir", "embek", "curiga", "embek"], energy: 0.46 },
    { kind: "hook", bars: 1, harmony: ["Akhir"], comp: "x:.25 r:.75 x:.25 r:.75 x:1 r:1", lead: ["lho"], energy: 0.62 },
  ],
});
export const LAGU = { intel, kejar, gang, telepon, jaring, langit, kambing };
export const susun = (n: keyof typeof LAGU) => composePiece(LAGU[n]());
