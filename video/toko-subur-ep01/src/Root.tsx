import { Composition } from "remotion";
import { Sketsa } from "./Sketsa";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Sketsa" component={Sketsa} durationInFrames={60} fps={30} width={1080} height={1920} />
  </>
);
