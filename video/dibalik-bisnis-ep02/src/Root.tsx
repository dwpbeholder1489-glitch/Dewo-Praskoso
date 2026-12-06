import React from "react";
import { Composition } from "remotion";
import { DURASI_DETIK, Ep02 } from "./ep02/Ep02";
import { muatFont, VIDEO } from "./seri/tema";

muatFont();

export const RemotionRoot: React.FC = () => (
  <Composition id="Ep02" component={Ep02} durationInFrames={DURASI_DETIK * VIDEO.fps} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
);
