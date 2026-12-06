import {registerRoot, Composition, Still} from 'remotion';
import {Cover} from './Cover';
import {Showcase, TOTAL} from './Showcase';
const Root = () => (<>
  <Composition id="Showcase" component={Showcase} durationInFrames={TOTAL} fps={30} width={1920} height={1080} />
  <Still id="Cover" component={Cover} width={1616} height={1264} />
</>);
registerRoot(Root);
