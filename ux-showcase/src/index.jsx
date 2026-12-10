import {registerRoot, Composition, Still} from 'remotion';
import {Cover} from './Cover';
import {Roulette} from './Roulette';
import {TikTakFull} from './TikTakFull';
import {Showcase, TOTAL} from './Showcase';
const Root = () => (<>
  <Composition id="Showcase" component={Showcase} durationInFrames={TOTAL} fps={30} width={1920} height={1080} />
  <Composition id="RouletteH" component={Roulette} durationInFrames={420} fps={30} width={1920} height={1080} />
  <Composition id="RouletteV" component={Roulette} durationInFrames={420} fps={30} width={1080} height={1920} />
  <Composition id="RouletteSq" component={Roulette} durationInFrames={420} fps={30} width={1080} height={1080} />
  <Composition id="TikTakFullH" component={TikTakFull} durationInFrames={420} fps={30} width={1920} height={1080} />
  <Composition id="TikTakFullSq" component={TikTakFull} durationInFrames={420} fps={30} width={1080} height={1080} />
  <Still id="Cover" component={Cover} width={1616} height={1264} />
</>);
registerRoot(Root);
