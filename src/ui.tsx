import type {CSSProperties, ReactNode} from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';

export const C = {
  bg: '#08152e',
  card: '#12264d',
  line: '#2b4578',
  text: '#f4f7ff',
  dim: '#9fb0d0',
  accent: '#37d6c5',
  gold: '#ffc857',
  grey: '#7d8597',
};

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** 0 → 1 trong 18 frame, bắt đầu từ `at` (frame cục bộ của Sequence). */
export const useEnter = (at: number) =>
  interpolate(useCurrentFrame(), [at, at + 18], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

export const Rise = ({at, style, children}: {at: number; style?: CSSProperties; children: ReactNode}) => {
  const p = useEnter(at);
  return (
    <div style={{...style, opacity: p * Number(style?.opacity ?? 1), translate: `0px ${(1 - p) * 30}px`}}>
      {children}
    </div>
  );
};

export const Title = ({children, sub}: {children: ReactNode; sub?: string}) => (
  <Rise at={0} style={{position: 'absolute', top: 50, left: 60, right: 60, textAlign: 'center'}}>
    <div style={{fontSize: 60, fontWeight: 800}}>{children}</div>
    {sub ? <div style={{fontSize: 30, color: C.dim, marginTop: 6}}>{sub}</div> : null}
  </Rise>
);
