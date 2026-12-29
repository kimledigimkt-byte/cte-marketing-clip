import '@fontsource/be-vietnam-pro/400.css';
import '@fontsource/be-vietnam-pro/600.css';
import '@fontsource/be-vietnam-pro/800.css';
import {useEffect, useState} from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, useDelayRender} from 'remotion';
import data from './data.json';
import {Alumni, Finale, Opening} from './scenes/People';
import {Kpi} from './scenes/Kpi';
import {Workload} from './scenes/Workload';
import {C} from './ui';

const SCENES = {opening: Opening, alumni: Alumni, workload: Workload, kpi: Kpi, finale: Finale};

const Captions = () => {
  const frame = useCurrentFrame();
  const caption = data.captions.find((c) => frame >= c.startFrame && frame < c.endFrame);
  if (!caption) return null;
  return (
    <div style={{position: 'absolute', bottom: 50, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{fontSize: 40, fontWeight: 600, padding: '14px 36px', borderRadius: 18, background: 'rgba(0,0,0,0.72)'}}>
        {caption.text}
      </div>
    </div>
  );
};

const useFonts = () => {
  const {delayRender, continueRender} = useDelayRender();
  const [handle] = useState(() => delayRender('fonts'));
  useEffect(() => {
    const sample = 'Đội hình gọn, việc không gọn ấữựộ';
    Promise.all([400, 600, 800].map((w) => document.fonts.load(`${w} 40px "Be Vietnam Pro"`, sample))).then(() =>
      continueRender(handle),
    );
  }, [handle, continueRender]);
};

export const Recap = () => {
  useFonts();
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text, fontFamily: '"Be Vietnam Pro", sans-serif'}}>
      {data.scenes.map((s) => {
        const Scene = SCENES[s.key as keyof typeof SCENES];
        return (
          <Sequence key={s.id} name={s.key} from={s.startFrame} durationInFrames={s.durationInFrames}>
            <Scene start={s.startFrame} />
          </Sequence>
        );
      })}
      <Captions />
    </AbsoluteFill>
  );
};
