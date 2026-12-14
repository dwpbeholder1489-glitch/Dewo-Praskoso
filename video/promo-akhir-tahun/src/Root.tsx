import { Composition } from "remotion";
import { PromoStory } from "./PromoStory";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="PromoAkhirTahun"
      component={PromoStory}
      durationInFrames={300}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        logoText: "LOGO",
        judul: "Promo Akhir Tahun",
        warnaLatar: "#7F1D1D",
        warnaAksen: "#FACC15",
      }}
    />
  );
};
