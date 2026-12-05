import React from "react";
import { Composition, Still } from "remotion";
import { Adegan8 } from "./ep01/Adegan8";
import { DURASI_DETIK, Ep01 } from "./ep01/Ep01";
import { UjiGaya3D } from "./ep01/UjiGaya3D";
import { ContohGaya } from "./ep01/ContohGaya";
import { muatFont, VIDEO } from "./seri/tema";

muatFont();

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Still id="ContohGaya" component={ContohGaya} width={VIDEO.width} height={VIDEO.height} />
      <Composition id="Ep01" component={Ep01} durationInFrames={DURASI_DETIK * VIDEO.fps} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
      <Still id="UjiGaya3D" component={UjiGaya3D} width={VIDEO.width} height={VIDEO.height} />
      <Composition id="Adegan8" component={Adegan8} durationInFrames={288} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    </>
  );
};
