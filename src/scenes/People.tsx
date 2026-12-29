import data from '../data.json';
import {C, Rise, Title, useEnter} from '../ui';

const row = {position: 'absolute', left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 40} as const;

const Person = ({name, badge, at, faded}: {name: string; badge: string; at: number; faded?: boolean}) => (
  <Rise at={at} style={{width: 400, padding: '32px 20px', borderRadius: 28, background: C.card, textAlign: 'center', border: `2px solid ${faded ? C.grey : C.accent}`, filter: faded ? 'grayscale(1)' : 'none', opacity: faded ? 0.6 : 1}}>
    <div style={{width: 110, height: 110, borderRadius: 55, margin: '0 auto 18px', background: faded ? C.grey : C.accent}} />
    <div style={{fontSize: 38, fontWeight: 800}}>{name}</div>
    <div style={{display: 'inline-block', marginTop: 16, padding: '8px 22px', borderRadius: 30, fontSize: 26, fontWeight: 600, background: faded ? C.grey : C.gold, color: C.bg}}>{badge}</div>
  </Rise>
);

export const Opening = (_: {start: number}) => {
  const first = data.headcountByQuarter[0];
  return (
    <>
      <Title sub="Marketing CTE · Recap 2026">{data.meta.title}</Title>
      <div style={{...row, top: 330}}>
        {Array.from({length: first.count}, (_, i) => (
          <Rise key={i} at={40 + i * 10} style={{width: 160, height: 160, borderRadius: 80, background: C.accent}}>{null}</Rise>
        ))}
      </div>
      <Rise at={110} style={{position: 'absolute', top: 560, width: '100%', textAlign: 'center'}}>
        <div style={{fontSize: 180, fontWeight: 800, color: C.gold, lineHeight: 1.1}}>{first.displayLabel}</div>
        <div style={{fontSize: 40, color: C.dim}}>chiến binh đầu năm ({first.quarter})</div>
      </Rise>
    </>
  );
};

const Bar = ({q, i}: {q: (typeof data.headcountByQuarter)[number]; i: number}) => {
  const p = useEnter(60 + i * 20);
  // Quý chưa xác nhận: cột cao cố định, không để lộ số tạm.
  const h = q.confirmed ? q.count * 40 : 150;
  return (
    <div style={{width: 160, textAlign: 'center', alignSelf: 'flex-end'}}>
      <div style={{fontSize: 46, fontWeight: 800}}>{q.displayLabel}</div>
      <div style={{height: h * p, borderRadius: 14, background: q.confirmed ? C.accent : 'transparent', border: q.confirmed ? 'none' : `3px dashed ${C.grey}`}} />
      <div style={{fontSize: 30, color: C.dim, marginTop: 10}}>{q.quarter}</div>
    </div>
  );
};

export const Alumni = (_: {start: number}) => (
  <>
    <Title sub="Sĩ số theo quý">Đội hình biến động</Title>
    <div style={{...row, top: 210, height: 350}}>
      {data.headcountByQuarter.map((q, i) => <Bar key={q.quarter} q={q} i={i} />)}
    </div>
    <div style={{...row, top: 600}}>
      {data.alumni.map((a, i) => <Person key={a.id} name={a.name} badge={a.badge} at={160 + i * 20} faded />)}
    </div>
  </>
);

export const Finale = (_: {start: number}) => (
  <>
    <Title sub="Cảm ơn người ở lại và các Alumni">Về đích 2026</Title>
    <div style={{...row, top: 300}}>
      {data.remainingMembers.map((m, i) => <Person key={m.id} name={m.name} badge={m.badge} at={20 + i * 15} />)}
    </div>
    <Rise at={180} style={{...row, top: 730, fontSize: 34, color: C.grey}}>
      {data.alumni.map((a) => <span key={a.id}>{a.name}</span>)}
    </Rise>
    <Rise at={300} style={{position: 'absolute', top: 820, width: '100%', textAlign: 'center', fontSize: 56, fontWeight: 800, color: C.gold}}>
      Hẹn gặp ở 2027!
    </Rise>
  </>
);
