import React from "react";
import { Composition } from "remotion";
import { Gaya } from "./ep02/Gaya";
import { muatFont, VIDEO } from "./ep02/tema";

muatFont();

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Gaya" component={Gaya} durationInFrames={2} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
  </>
);
