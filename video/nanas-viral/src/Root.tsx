import React from "react";
import { Composition } from "remotion";
import { ADEGAN } from "./Adegan";
import { muatFont, VIDEO } from "./tema";

muatFont();

export const RemotionRoot: React.FC = () => (
  <>
    {ADEGAN.map(([id, C]) => (
      <Composition key={id} id={`P${id}`} component={C} durationInFrames={60} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    ))}
  </>
);
