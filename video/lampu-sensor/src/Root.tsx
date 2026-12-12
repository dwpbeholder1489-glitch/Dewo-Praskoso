import React from "react";
import { Composition } from "remotion";
import { muatFont, VIDEO } from "./tema";
import { PANEL, PANJANG, PapanGaya } from "./Gaya";

muatFont();

export const RemotionRoot: React.FC = () => (
  <Composition id="Gaya" component={PapanGaya} durationInFrames={PANEL.length * PANJANG} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
);
