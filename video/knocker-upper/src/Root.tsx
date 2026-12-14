import React from "react";
import { Composition } from "remotion";
import { muatFont, VIDEO } from "./tema";
import { TOTAL_FRAME, VideoKnocker } from "./Video";

muatFont();

export const RemotionRoot: React.FC = () => (
  <Composition id="Video" component={VideoKnocker} durationInFrames={TOTAL_FRAME} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
);
