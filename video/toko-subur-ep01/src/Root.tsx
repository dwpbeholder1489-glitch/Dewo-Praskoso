import React from "react";
import { Still } from "remotion";
import { ContohGaya } from "./ep01/ContohGaya";
import { muatFont, VIDEO } from "./seri/tema";

muatFont();

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Still id="ContohGaya" component={ContohGaya} width={VIDEO.width} height={VIDEO.height} />
    </>
  );
};
