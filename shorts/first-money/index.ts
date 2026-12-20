import React, {useLayoutEffect, useRef} from 'react';
import {Composition, registerRoot, useCurrentFrame} from 'remotion';
// @ts-ignore Local canvas animation shared with the offline preview.
import {draw} from './draw.js';

function FirstMoney() {
  const ref = useRef<HTMLCanvasElement>(null);
  const frame = useCurrentFrame();
  useLayoutEffect(() => { draw(ref.current, frame/30, [], false); }, [frame]);
  return React.createElement('canvas', {width:1080,height:1920,ref});
}
const Root = () => React.createElement(Composition, {
  id:'FirstMoney', component: FirstMoney, durationInFrames:1800,
  fps:30,width:1080,height:1920,
});
registerRoot(Root);
