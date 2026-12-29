import {interpolate, useCurrentFrame} from 'remotion';
import data from '../data.json';
import {C, clamp, Rise, Title} from '../ui';

type Kpi = {
  id: string; hero: boolean; value: number; suffix: string; label: string;
  detail?: string; breakdown?: {period: string; value: number}[];
};

// Mốc theo caption c11 (LASIK) và c12 (lead), frame tuyệt đối.
const LASIK_AT = 1845;
const LEADS_AT = 2070;

const Count = ({to, at}: {to: number; at: number}) => {
  const value = interpolate(useCurrentFrame(), [at, at + 45], [0, to], clamp);
  return <>{Math.round(value).toLocaleString('vi-VN')}</>;
};

export const Kpi = ({start}: {start: number}) => {
  const frame = useCurrentFrame() + start;
  const kpis = data.kpiHighlights as Kpi[];
  return (
    <>
      <Title sub={`Dữ liệu tính đến ${data.meta.dataAsOf.split('-').reverse().join('/')}`}>Kết quả nổi bật</Title>

      <div style={{position: 'absolute', top: 205, left: 80, right: 80, display: 'flex', gap: 40}}>
        {kpis.filter((k) => k.hero).map((k, i) => {
          const color = i === 0 ? C.gold : C.accent;
          const lit = k.id === 'lasik' && frame >= LASIK_AT && frame < LEADS_AT;
          return (
            <Rise key={k.id} at={15 + i * 15} style={{flex: 1, height: 450, borderRadius: 36, background: C.card, border: `5px solid ${color}`, boxShadow: lit ? `0 0 60px ${color}` : 'none', textAlign: 'center', paddingTop: 20}}>
              <div style={{fontSize: 40, fontWeight: 800}}>{k.label}</div>
              <div style={{fontSize: 200, fontWeight: 800, color, lineHeight: 1.2}}>
                <Count to={k.value} at={30 + i * 15} />{k.suffix}
              </div>
              <div style={{fontSize: 34, color: C.dim}}>{k.detail}</div>
              {k.breakdown ? (
                <div style={{display: 'flex', justifyContent: 'center', gap: 20, marginTop: 14}}>
                  {k.breakdown.map((b) => (
                    <div key={b.period} style={{width: 210, padding: '6px 0', borderRadius: 14, background: C.bg, fontSize: 30}}>
                      {b.period}: <b style={{color}}>{b.value}</b>
                    </div>
                  ))}
                </div>
              ) : null}
            </Rise>
          );
        })}
      </div>

      <div style={{position: 'absolute', top: 690, left: 80, right: 80, display: 'flex', gap: 24}}>
        {kpis.filter((k) => !k.hero).map((k, i) => {
          const lit = k.id === 'leads' && frame >= LEADS_AT;
          return (
            <Rise key={k.id} at={60 + i * 10} style={{flex: 1, height: 150, borderRadius: 20, background: C.card, border: `3px solid ${lit ? C.gold : C.line}`, textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
              <div style={{fontSize: k.id === 'healthtalk' ? 44 : 60, fontWeight: 800, color: lit ? C.gold : C.text, height: 80, lineHeight: '80px'}}>
                <Count to={k.value} at={60 + i * 10} />{k.suffix}
              </div>
              <div style={{fontSize: 24, color: C.dim}}>{k.label}</div>
            </Rise>
          );
        })}
      </div>

      <Rise at={90} style={{position: 'absolute', top: 870, left: 80, right: 80, textAlign: 'center', fontSize: 22, color: C.dim}}>
        * {data.meta.note}
      </Rise>
    </>
  );
};
