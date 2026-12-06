import React from "react";
import { Composition, Still } from "remotion";
import { DURASI_DETIK, Ep01 } from "./ep01/Ep01";
import { Thumbnail } from "./ep01/Thumbnail";
import { muatFont, VIDEO } from "./seri/tema";

muatFont();

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Ep01" component={Ep01} durationInFrames={DURASI_DETIK * VIDEO.fps} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Thumbnail" component={Thumbnail} width={VIDEO.width} height={VIDEO.height} />
  </>
);
