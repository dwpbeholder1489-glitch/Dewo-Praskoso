import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Inter (SIL Open Font License 1.1), file dari paket @fontsource/inter
for (const w of ["400", "500", "600", "700", "800"]) {
  loadFont({
    family: "Inter",
    url: staticFile(`fonts/inter-latin-${w}-normal.woff2`),
    weight: w,
  });
}
