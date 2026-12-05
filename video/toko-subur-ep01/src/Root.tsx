import React from "react";
import { Composition, Still } from "remotion";
import { Adegan8 } from "./ep01/Adegan8";
import { ContohGaya } from "./ep01/ContohGaya";
import { muatFont, VIDEO } from "./seri/tema";

muatFont();

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Still id="ContohGaya" component={ContohGaya} width={VIDEO.width} height={VIDEO.height} />
      <Composition id="Adegan8" component={Adegan8} durationInFrames={360} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    </>
  );
};
