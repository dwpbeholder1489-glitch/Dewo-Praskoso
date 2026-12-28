import { Composition, continueRender, delayRender, staticFile } from 'remotion';
import { Promo } from './Promo';
import { TOTAL } from './waktu';
const tunggu = delayRender('font');
const f = new FontFace('Instrument', `url(${staticFile('font/instrument.woff2')})`, { weight: '400 700' });
f.load().then(() => { document.fonts.add(f); continueRender(tunggu); });
export const Root = () => <Composition id="Promo" component={Promo} durationInFrames={TOTAL} fps={30} width={1080} height={1920} />;
