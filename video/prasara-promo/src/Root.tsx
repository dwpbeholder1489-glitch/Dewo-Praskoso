import { Composition } from "remotion";
import { PrasaraPromo, DURASI } from "./PrasaraPromo";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="PrasaraPromo"
      component={PrasaraPromo}
      durationInFrames={DURASI}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
