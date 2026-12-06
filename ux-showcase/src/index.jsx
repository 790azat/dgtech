import {registerRoot, Composition} from 'remotion';
import {Showcase, TOTAL} from './Showcase';
const Root = () => <Composition id="Showcase" component={Showcase} durationInFrames={TOTAL} fps={30} width={1920} height={1080} />;
registerRoot(Root);
