import React from "react";
import { Composition } from "remotion";
import { DURASI, Ep02 } from "./ep02/Ep02";
import { Gaya } from "./ep02/Gaya";
import { muatFont, VIDEO } from "./ep02/tema";

muatFont();

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="AiCeritaEp02" component={Ep02} durationInFrames={DURASI} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} defaultProps={{ musik: true }} />
    <Composition id="Gaya" component={Gaya} durationInFrames={2} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
  </>
);
