import {interpolate, useCurrentFrame} from 'remotion';
import data from '../data.json';
import {C, clamp, Rise, Title} from '../ui';

const CATEGORY: Record<string, [string, string]> = {
  event: ['Sự kiện', '#6ea8ff'],
  csr: ['CSR', '#37d6c5'],
  opening: ['Khai trương', '#ffc857'],
  internal: ['Nội bộ', '#b99cff'],
  community: ['Cộng đồng', '#ff9f6e'],
  service: ['Dịch vụ', '#f58fc2'],
};

const SUMMARY_AT = 1530;
const total = data.kpiHighlights.find((k) => k.id === 'activities')!;

export const Workload = ({start}: {start: number}) => {
  const frame = useCurrentFrame();
  const dimmed = interpolate(frame, [SUMMARY_AT - start, SUMMARY_AT - start + 15], [1, 0.2], clamp);
  return (
    <>
      <Title>Lịch hoạt động 2026</Title>
      <div style={{position: 'absolute', top: 145, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 34, fontSize: 22, color: C.dim}}>
        {Object.entries(CATEGORY).map(([key, [label, color]]) => (
          <span key={key}><span style={{color}}>●</span> {label}</span>
        ))}
      </div>

      <div style={{position: 'absolute', top: 195, left: 60, right: 60, display: 'flex', gap: 12, opacity: dimmed}}>
        {data.activities.map((m) => (
          <div key={m.month} style={{flex: 1, minWidth: 0}}>
            <Rise at={m.items[0].enterFrame - start} style={{fontSize: 27, fontWeight: 800, textAlign: 'center', marginBottom: 12}}>
              {m.monthLabel}
            </Rise>
            {m.items.map((item) => (
              <Rise key={item.no} at={item.enterFrame - start} style={{height: 90, marginBottom: 9, padding: '0 10px', borderRadius: 12, background: C.card, borderLeft: `7px solid ${CATEGORY[item.category][1]}`, display: 'flex', alignItems: 'center', fontSize: 21, fontWeight: 600, lineHeight: 1.25}}>
                {item.label}
              </Rise>
            ))}
          </div>
        ))}
      </div>

      <div style={{position: 'absolute', top: 750, left: 60, right: 60, display: 'flex', gap: 24}}>
        {data.alwaysOn.map((a) => (
          <Rise key={a.id} at={a.enterFrame - start} style={{flex: 1, height: 140, borderRadius: 20, border: `3px solid ${C.accent}`, background: C.card, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '0 20px'}}>
            <div style={{fontSize: 36, fontWeight: 800, color: C.accent}}>{a.label}</div>
            <div style={{fontSize: 23, marginTop: 6}}>{a.detail}</div>
          </Rise>
        ))}
      </div>

      {/* Thẻ tổng kết nằm trên lịch, không che 3 block alwaysOn */}
      <Rise at={SUMMARY_AT - start} style={{position: 'absolute', top: 270, left: 510, width: 900, height: 370, borderRadius: 36, background: C.gold, color: C.bg, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
        <div style={{fontSize: 210, fontWeight: 800, lineHeight: 1}}>{total.value}</div>
        <div style={{fontSize: 60, fontWeight: 800}}>hạng mục</div>
      </Rise>
    </>
  );
};
