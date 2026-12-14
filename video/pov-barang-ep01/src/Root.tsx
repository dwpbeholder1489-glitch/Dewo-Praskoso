import React from "react";
import { Composition } from "remotion";
import { muatFont, VIDEO } from "./tema";
import { Gaya } from "./Gaya";
import { TOTAL_FRAME, VideoPOV } from "./Video";

muatFont();

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Video" component={VideoPOV} durationInFrames={TOTAL_FRAME} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Gaya" component={Gaya} durationInFrames={60} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
  </>
);
