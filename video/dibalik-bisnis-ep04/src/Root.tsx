import React from "react";
import { Composition } from "remotion";
import { DURASI_DETIK, Ep04 } from "./ep04/Ep04";
import { muatFont, VIDEO } from "./seri/tema";

muatFont();

export const RemotionRoot: React.FC = () => (
  <Composition id="Ep04" component={Ep04} durationInFrames={DURASI_DETIK * VIDEO.fps} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
);
