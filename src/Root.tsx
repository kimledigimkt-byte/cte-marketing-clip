import {Composition} from 'remotion';
import data from './data.json';
import {Recap} from './Recap';

export const Root = () => (
  <Composition
    id="MarketingCteRecap2026"
    component={Recap}
    durationInFrames={data.meta.durationInFrames}
    fps={data.meta.fps}
    width={data.meta.width}
    height={data.meta.height}
  />
);
