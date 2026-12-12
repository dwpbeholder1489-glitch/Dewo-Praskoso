import React from "react";
import { Composition } from "remotion";
import { ADEGAN } from "./Adegan";
import { muatFont, VIDEO } from "./tema";
import { TOTAL_FRAME, VideoNanas } from "./Video";

muatFont();

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Video" component={VideoNanas} durationInFrames={TOTAL_FRAME} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    {ADEGAN.map(([id, C]) => (
      <Composition key={id} id={`P${id}`} component={C} durationInFrames={60} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    ))}
  </>
);
