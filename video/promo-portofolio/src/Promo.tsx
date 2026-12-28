import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { Ajakan, Cari, Serentak, Tim } from './Akhir';
import { Chat, Kenalan } from './Awal';
import { Hunian, Revisi, Undangan } from './Karya';
import { Prasara } from './Prasara';
import { MULAI as M, TOTAL } from './waktu';

export const Promo: React.FC = () => <AbsoluteFill style={{ background: '#f7f7f5', fontFamily: 'Instrument', overflow: 'hidden' }}>
  <Sequence name="Chat" from={M.chat} durationInFrames={210}><Chat /></Sequence>
  <Sequence name="PRASARA" from={M.prasara - 12} durationInFrames={474}><Prasara /></Sequence>
  <Sequence name="Kenalan" from={M.kenalan} durationInFrames={152}><Kenalan /></Sequence>
  <Sequence name="Cari" from={M.cari} durationInFrames={241}><Cari /></Sequence>
  <Sequence name="Undangan" from={M.undangan} durationInFrames={135}><Undangan /></Sequence>
  <Sequence name="Hunian" from={M.hunian} durationInFrames={135}><Hunian /></Sequence>
  <Sequence name="Revisi" from={M.revisi} durationInFrames={120}><Revisi /></Sequence>
  <Sequence name="Tim" from={M.tim} durationInFrames={180}><Tim /></Sequence>
  <Sequence name="Kata" from={M.kata} durationInFrames={90}><Serentak /></Sequence>
  <Sequence name="Ajakan" from={M.ajakan} durationInFrames={TOTAL - M.ajakan}><Ajakan /></Sequence>
  <Audio src={staticFile('musik/suara.wav')} />
</AbsoluteFill>;
