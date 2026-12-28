import { Composition, continueRender, delayRender, staticFile } from 'remotion';
import { Beat } from './beat/Beat';
import { Promo } from './Promo';
import { TOTAL } from './waktu';
import { FPS, FRAME, SUB } from './waktu-beat';
const tunggu = delayRender('font');
Promise.all(([['Instrument', 'instrument', { weight: '400 700' }], ['Bricolage', 'bricolage', { weight: '200 800', stretch: '75% 100%' }], ['Fraunces', 'fraunces-miring', { weight: '100 900', style: 'italic' }], ['Caveat', 'caveat', { weight: '400 700' }]] as [string, string, FontFaceDescriptors][]).map(([n, f, d]) => new FontFace(n, `url(${staticFile(`font/${f}.woff2`)})`, d).load().then((x) => document.fonts.add(x)))).then(() => continueRender(tunggu));
export const Root = () => <><Composition id="Beat" component={Beat} durationInFrames={FRAME * SUB} fps={FPS * SUB} width={1080} height={1920} /><Composition id="Promo" component={Promo} durationInFrames={TOTAL} fps={30} width={1080} height={1920} /></>;
