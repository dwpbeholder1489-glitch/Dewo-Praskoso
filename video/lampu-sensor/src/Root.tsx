import React from "react";
import { Composition } from "remotion";
import { muatFont, VIDEO } from "./tema";
import { PANEL, PANJANG, PapanGaya } from "./Gaya";
import { TOTAL_FRAME, VideoLampu } from "./Video";

muatFont();

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Video" component={VideoLampu} durationInFrames={TOTAL_FRAME} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Gaya" component={PapanGaya} durationInFrames={PANEL.length * PANJANG} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
  </>
);
