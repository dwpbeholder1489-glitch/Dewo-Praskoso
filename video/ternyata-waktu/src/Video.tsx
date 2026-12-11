import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { A1 } from "./adegan/A1";
import { A2 } from "./adegan/A2";
import { A3 } from "./adegan/A3";
import { A4 } from "./adegan/A4";
import { A5 } from "./adegan/A5";
import { A6 } from "./adegan/A6";
import { A7 } from "./adegan/A7";
import { A8 } from "./adegan/A8";
import { Subtitle } from "./Teks";
import { VIDEO } from "./tema";
import { ADEGAN, SUB } from "./waktu";

const ISI: React.FC[] = [A1, A2, A3, A4, A5, A6, A7, A8];

export const Video: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {ISI.map((A, i) => (
        <Sequence key={i} from={ADEGAN[i] * VIDEO.fps} durationInFrames={(ADEGAN[i + 1] - ADEGAN[i]) * VIDEO.fps}>
          <A />
        </Sequence>
      ))}
      <Subtitle potongan={SUB} t={f / VIDEO.fps} />
    </AbsoluteFill>
  );
};
