import React from "react";
import { Composition } from "remotion";
import { Video } from "./Video";
import { DURASI, muatFont, VIDEO } from "./tema";

muatFont();

export const RemotionRoot: React.FC = () => (
  <Composition id="TernyataWaktu" component={Video} durationInFrames={DURASI} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
);
