import {registerRoot, Composition} from 'remotion';
import {Promo} from './Promo';
const Root = () => (
  <Composition id="Promo" component={Promo} durationInFrames={1190} fps={30} width={1920} height={1080} />
);
registerRoot(Root);
