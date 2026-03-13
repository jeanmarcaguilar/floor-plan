import { useState } from "react";

const S = 22;
const p = (v) => v * S;
const W = 30, H = 23;
const OX = 4, OY = 4;

// ── Door component (simplified for space) ──
function Door({ wx, wy, axis, hinge, swing, size = 2 }) {
  const doorLen = size * S;
  const gapW = axis === "h" ? doorLen : 11;
  const gapH = axis === "h" ? 11 : doorLen;
  const gx = axis === "h" ? (hinge === "start" ? wx : wx - doorLen) : wx - 5;
  const gy = axis === "h" ? wy - 5 : (hinge === "start" ? wy : wy - doorLen);
  const hx = axis === "h" ? (hinge === "start" ? wx : wx - doorLen) : wx;
  const hy = axis === "h" ? wy : (hinge === "start" ? wy : wy - doorLen);
  let lx2, ly2, arcSweep, arcX, arcY;
  if (axis === "h") {
    const dir = hinge === "start" ? 1 : -1;
    if (swing === "neg") {
      lx2 = hx; ly2 = hy - doorLen;
      arcX = dir * doorLen; arcY = 0;
      arcSweep = hinge === "start" ? 1 : 0;
    } else {
      lx2 = hx + dir * doorLen; ly2 = hy;
      arcX = 0; arcY = doorLen;
      arcSweep = hinge === "start" ? 0 : 1;
    }
  } else {
    if (swing === "neg") {
      lx2 = hx - doorLen; ly2 = hy;
      arcX = -doorLen; arcY = 0;
      arcSweep = hinge === "start" ? 0 : 1;
    } else {
      lx2 = hx + doorLen; ly2 = hy;
      arcX = doorLen; arcY = 0;
      arcSweep = hinge === "start" ? 1 : 0;
    }
  }
  return (
    <g>
      <rect x={gx} y={gy} width={gapW} height={gapH} fill="#0c0c0c" />
      <line x1={hx} y1={hy} x2={lx2} y2={ly2} stroke="#ff4d8d" strokeWidth={1.8} />
      <path d={`M ${lx2} ${ly2} A ${doorLen} ${doorLen} 0 0 ${arcSweep} ${hx + arcX} ${hy + arcY}`}
        fill="none" stroke="#ff4d8d" strokeWidth={0.9} strokeDasharray="3,2" opacity={0.55} />
      <circle cx={hx} cy={hy} r={2.2} fill="#ff4d8d" opacity={0.9} />
    </g>
  );
}

// ── Window components ──
function WinH({ x, y, len = 3 }) {
  const l = len * S;
  return (
    <g>
      <rect x={x} y={y - 4} width={l} height={8} fill="#0c0c0c" />
      <line x1={x} y1={y - 3.5} x2={x + l} y2={y - 3.5} stroke="#333" strokeWidth={1} />
      <line x1={x} y1={y} x2={x + l} y2={y} stroke="#ff4d8d" strokeWidth={4} />
      <line x1={x} y1={y + 3.5} x2={x + l} y2={y + 3.5} stroke="#333" strokeWidth={1} />
      <line x1={x} y1={y - 3} x2={x + l} y2={y - 3} stroke="#ff9ec5" strokeWidth={0.7} opacity={0.5} />
      <line x1={x} y1={y + 3} x2={x + l} y2={y + 3} stroke="#ff9ec5" strokeWidth={0.7} opacity={0.5} />
    </g>
  );
}
function WinV({ x, y, len = 3 }) {
  const l = len * S;
  return (
    <g>
      <rect x={x - 4} y={y} width={8} height={l} fill="#0c0c0c" />
      <line x1={x - 3.5} y1={y} x2={x - 3.5} y2={y + l} stroke="#333" strokeWidth={1} />
      <line x1={x} y1={y} x2={x} y2={y + l} stroke="#ff4d8d" strokeWidth={4} />
      <line x1={x + 3.5} y1={y} x2={x + 3.5} y2={y + l} stroke="#333" strokeWidth={1} />
      <line x1={x - 3} y1={y} x2={x - 3} y2={y + l} stroke="#ff9ec5" strokeWidth={0.7} opacity={0.5} />
      <line x1={x + 3} y1={y} x2={x + 3} y2={y + l} stroke="#ff9ec5" strokeWidth={0.7} opacity={0.5} />
    </g>
  );
}

// ── FURNITURE COMPONENTS (kept as before) ──
function Bed({ x, y, w, h }) {
  return (
    <g opacity={0.5}>
      <rect x={x} y={y} width={w} height={h} rx={2} fill="#ff4d8d06" stroke="#ff4d8d" strokeWidth={1} />
      <rect x={x} y={y} width={w} height={h * 0.26} rx={1.5} fill="#ff4d8d20" stroke="#ff4d8d" strokeWidth={0.7} />
      <line x1={x+w*0.28} y1={y+h*0.26} x2={x+w*0.28} y2={y+h} stroke="#ff4d8d44" strokeWidth={0.6} strokeDasharray="2,2"/>
      <line x1={x+w*0.72} y1={y+h*0.26} x2={x+w*0.72} y2={y+h} stroke="#ff4d8d44" strokeWidth={0.6} strokeDasharray="2,2"/>
      <ellipse cx={x+w*0.28} cy={y+h*0.13} rx={w*0.07} ry={h*0.07} fill="#ff4d8d33"/>
      <ellipse cx={x+w*0.72} cy={y+h*0.13} rx={w*0.07} ry={h*0.07} fill="#ff4d8d33"/>
      <rect x={x+w*0.2} y={y+h*0.05} width={w*0.15} height={h*0.1} rx={2} fill="#ff4d8d15" stroke="#ff4d8d88" strokeWidth={0.4}/>
      <rect x={x+w*0.65} y={y+h*0.05} width={w*0.15} height={h*0.1} rx={2} fill="#ff4d8d15" stroke="#ff4d8d88" strokeWidth={0.4}/>
    </g>
  );
}
function NightStand({ x, y }) {
  const sz = 1.2 * S;
  return (
    <g opacity={0.4}>
      <rect x={x} y={y} width={sz} height={sz} rx={1} fill="none" stroke="#ff4d8d" strokeWidth={0.7}/>
      <line x1={x+4} y1={y+sz*0.3} x2={x+sz-4} y2={y+sz*0.3} stroke="#ff4d8d66" strokeWidth={0.4}/>
      <line x1={x+4} y1={y+sz*0.6} x2={x+sz-4} y2={y+sz*0.6} stroke="#ff4d8d66" strokeWidth={0.4}/>
      <circle cx={x+sz*0.5} cy={y+sz*0.2} r={3} fill="#ff4d8d44"/>
      <line x1={x+sz*0.5} y1={y+sz*0.2} x2={x+sz*0.5} y2={y+sz*0.5} stroke="#ff4d8d88" strokeWidth={0.4}/>
    </g>
  );
}
function Wardrobe({ x, y, w, h, doors = 2 }) {
  return (
    <g opacity={0.4}>
      <rect x={x} y={y} width={w} height={h} rx={1} fill="#ff4d8d06" stroke="#ff4d8d" strokeWidth={0.8}/>
      {[...Array(doors-1)].map((_,i)=>(
        <line key={i} x1={x+(i+1)*w/doors} y1={y} x2={x+(i+1)*w/doors} y2={y+h} stroke="#ff4d8d55" strokeWidth={0.6}/>
      ))}
      {[...Array(doors)].map((_,i)=>(
        <g key={i}>
          <circle cx={x+(i+0.5)*w/doors} cy={y+h/2} r={2} fill="#ff4d8d33" stroke="#ff4d8d88" strokeWidth={0.4}/>
          <rect x={x+i*w/doors+4} y={y+h*0.2} width={w/doors-8} height={h*0.3} rx={1} fill="#ff4d8d0f" stroke="#ff4d8d33" strokeWidth={0.3}/>
        </g>
      ))}
    </g>
  );
}
function Desk({ x, y, w, h, hasChair = true }) {
  return (
    <g opacity={0.45}>
      <rect x={x} y={y} width={w} height={h} rx={1} fill="none" stroke="#ff4d8d" strokeWidth={0.9}/>
      <rect x={x+w*0.55} y={y+3} width={w*0.38} height={h*0.7} rx={1} fill="#ff4d8d12" stroke="#ff4d8d88" strokeWidth={0.6}/>
      <circle cx={x+w*0.74} cy={y+h*0.55} r={3} fill="#ff4d8d44"/>
      <rect x={x+8} y={y+8} width={12} height={8} rx={1} fill="#ff4d8d22" stroke="#ff4d8d66" strokeWidth={0.4}/>
      {hasChair && <rect x={x+w/2-7} y={y+h+2} width={14} height={10} rx={2} fill="none" stroke="#ff4d8d88" strokeWidth={0.6}/>}
    </g>
  );
}
function Bookshelf({ x, y, w, h, shelves = 3 }) {
  const sh = h / (shelves + 1);
  return (
    <g opacity={0.5}>
      <rect x={x} y={y} width={w} height={h} rx={1} fill="none" stroke="#ff4d8d" strokeWidth={0.8}/>
      <line x1={x+w/3} y1={y} x2={x+w/3} y2={y+h} stroke="#ff4d8d55" strokeWidth={0.5}/>
      <line x1={x+2*w/3} y1={y} x2={x+2*w/3} y2={y+h} stroke="#ff4d8d55" strokeWidth={0.5}/>
      {[...Array(shelves)].map((_,i)=>(
        <line key={i} x1={x} y1={y+(i+1)*sh} x2={x+w} y2={y+(i+1)*sh} stroke="#ff4d8d88" strokeWidth={0.6}/>
      ))}
      {[...Array(9)].map((_,i)=>(
        <rect key={i} x={x+4+(i%3)*(w/3-8)} y={y+4+Math.floor(i/3)*sh} width={6} height={sh-8} rx={0.8}
          fill="#ff4d8d22" stroke="#ff4d8d66" strokeWidth={0.4}/>
      ))}
    </g>
  );
}
function Sofa({ x, y, w, h }) {
  return (
    <g opacity={0.45}>
      <rect x={x} y={y} width={w} height={h} rx={3} fill="#ff4d8d0c" stroke="#ff4d8d" strokeWidth={1}/>
      <rect x={x} y={y+h*0.58} width={w} height={h*0.42} rx={2} fill="#ff4d8d18" stroke="#ff4d8d55" strokeWidth={0.6}/>
      <rect x={x} y={y} width={h*0.3} height={h} rx={2} fill="#ff4d8d18" stroke="#ff4d8d55" strokeWidth={0.6}/>
      <rect x={x+w-h*0.3} y={y} width={h*0.3} height={h} rx={2} fill="#ff4d8d18" stroke="#ff4d8d55" strokeWidth={0.6}/>
      <line x1={x+w*0.33} y1={y+h*0.58} x2={x+w*0.33} y2={y+h} stroke="#ff4d8d33" strokeWidth={0.6}/>
      <line x1={x+w*0.66} y1={y+h*0.58} x2={x+w*0.66} y2={y+h} stroke="#ff4d8d33" strokeWidth={0.6}/>
      <circle cx={x+w*0.2} cy={y+h*0.3} r={6} fill="#ff4d8d22" stroke="#ff4d8d88" strokeWidth={0.4}/>
      <circle cx={x+w*0.8} cy={y+h*0.3} r={6} fill="#ff4d8d22" stroke="#ff4d8d88" strokeWidth={0.4}/>
    </g>
  );
}
function Armchair({ x, y }) {
  return (
    <g opacity={0.5}>
      <rect x={x} y={y} width={S*1.4} height={S*1.2} rx={3} fill="none" stroke="#ff4d8d" strokeWidth={0.8}/>
      <rect x={x+S*0.3} y={y+S*0.7} width={S*0.8} height={S*0.3} rx={1.5} fill="none" stroke="#ff4d8d88" strokeWidth={0.5}/>
      <circle cx={x+S*0.35} cy={y+S*0.4} r={S*0.2} fill="#ff4d8d22" stroke="#ff4d8d88" strokeWidth={0.5}/>
      <circle cx={x+S*1.05} cy={y+S*0.4} r={S*0.2} fill="#ff4d8d22" stroke="#ff4d8d88" strokeWidth={0.5}/>
    </g>
  );
}
function CoffeeTable({ x, y, w, h }) {
  return (
    <g opacity={0.4}>
      <rect x={x} y={y} width={w} height={h} rx={2} fill="none" stroke="#ff4d8d" strokeWidth={0.8}/>
      <rect x={x+3} y={y+3} width={w-6} height={h-6} rx={1} fill="none" stroke="#ff4d8d55" strokeWidth={0.5}/>
      <rect x={x+8} y={y+8} width={w-16} height={6} rx={1} fill="#ff4d8d22" stroke="#ff4d8d66" strokeWidth={0.3}/>
      {[[5,5],[w-5,5],[5,h-5],[w-5,h-5]].map(([ox2,oy2],i)=>(
        <circle key={i} cx={x+ox2} cy={y+oy2} r={2} fill="#ff4d8d33"/>
      ))}
    </g>
  );
}
function TV({ x, y, w }) {
  return (
    <g opacity={0.45}>
      <rect x={x} y={y} width={w} height={S*0.5} rx={1} fill="#ff4d8d0f" stroke="#ff4d8d" strokeWidth={0.8}/>
      <rect x={x+2} y={y+2} width={w-4} height={S*0.5-4} rx={0.5} fill="#ff4d8d15" stroke="#ff4d8d55" strokeWidth={0.4}/>
      <circle cx={x+w/4} cy={y+S*0.25} r={3} fill="#ff4d8d33"/>
      <rect x={x+w/2} y={y+S*0.15} width={w/4} height={S*0.2} rx={1} fill="#ff4d8d22"/>
      <line x1={x+w/2-5} y1={y+S*0.5} x2={x+w/2-5} y2={y+S*0.8} stroke="#ff4d8d55" strokeWidth={0.8}/>
      <line x1={x+w/2+5} y1={y+S*0.5} x2={x+w/2+5} y2={y+S*0.8} stroke="#ff4d8d55" strokeWidth={0.8}/>
      <line x1={x+w/2-10} y1={y+S*0.8} x2={x+w/2+10} y2={y+S*0.8} stroke="#ff4d8d55" strokeWidth={0.8}/>
    </g>
  );
}
function DiningTable({ x, y, w, h }) {
  const cs = 7;
  return (
    <g opacity={0.45}>
      <rect x={x} y={y} width={w} height={h} rx={2} fill="none" stroke="#ff4d8d" strokeWidth={0.9}/>
      <line x1={x+w*0.2} y1={y} x2={x+w*0.2} y2={y+h} stroke="#ff4d8d22" strokeWidth={0.3} strokeDasharray="2,2"/>
      <line x1={x+w*0.8} y1={y} x2={x+w*0.8} y2={y+h} stroke="#ff4d8d22" strokeWidth={0.3} strokeDasharray="2,2"/>
      <circle cx={x+w/2} cy={y+h/2} r={5} fill="#ff4d8d22" stroke="#ff4d8d66" strokeWidth={0.4}/>
      {[0.2,0.5,0.8].map((f,i)=>(
        <g key={i}>
          <rect x={x+w*f-cs/2} y={y-cs-2} width={cs} height={cs} rx={1} fill="none" stroke="#ff4d8d88" strokeWidth={0.7}/>
          <rect x={x+w*f-cs/2} y={y+h+2} width={cs} height={cs} rx={1} fill="none" stroke="#ff4d8d88" strokeWidth={0.7}/>
        </g>
      ))}
      {[[x-cs-2,y+h*0.3],[x+w+2,y+h*0.3],[x-cs-2,y+h*0.7],[x+w+2,y+h*0.7]].map(([cx2,cy2],i)=>(
        <rect key={i} x={cx2} y={cy2} width={cs} height={cs} rx={1} fill="none" stroke="#ff4d8d88" strokeWidth={0.7}/>
      ))}
    </g>
  );
}
function KitchenL({ x, y }) {
  return (
    <g opacity={0.5}>
      <rect x={x} y={y} width={p(10)} height={p(1.8)} rx={1} fill="none" stroke="#ff4d8d" strokeWidth={0.9}/>
      <rect x={x+p(10)-p(1.8)} y={y} width={p(1.8)} height={p(7)} rx={1} fill="none" stroke="#ff4d8d" strokeWidth={0.9}/>
      {[2,4,6,8].map(v=>(
        <line key={v} x1={x+p(v)} y1={y+p(0.9)} x2={x+p(v)} y2={y+p(1.7)} stroke="#ff4d8d55" strokeWidth={0.5}/>
      ))}
      {[1,3,5,7,9].map(v=>(
        <circle key={v} cx={x+p(v-0.5)} cy={y+p(1.3)} r={1.5} fill="#ff4d8d33"/>
      ))}
      {[[1,0.5],[2.5,0.5],[1,1.3],[2.5,1.3]].map(([bx,by],i)=>(
        <circle key={i} cx={x+p(bx)} cy={y+p(by)} r={S*0.28} fill="none" stroke="#ff4d8d" strokeWidth={0.7}/>
      ))}
      <rect x={x+p(5.5)} y={y+p(0.2)} width={p(1.5)} height={p(1.3)} rx={3} fill="none" stroke="#ff4d8d88" strokeWidth={0.7}/>
      <circle cx={x+p(6.25)} cy={y+p(0.85)} r={3} fill="#ff4d8d44"/>
      <line x1={x+p(6.25)} y1={y+p(0.2)} x2={x+p(6.25)} y2={y+p(0.1)} stroke="#ff4d8d88" strokeWidth={0.5}/>
      <rect x={x+p(8.2)} y={y+p(0.1)} width={p(1.6)} height={p(1.6)} rx={1} fill="#ff4d8d0f" stroke="#ff4d8d" strokeWidth={0.7}/>
      <line x1={x+p(9)} y1={y+p(0.1)} x2={x+p(9)} y2={y+p(1.7)} stroke="#ff4d8d55" strokeWidth={0.5}/>
      <circle cx={x+p(8.7)} cy={y+p(0.7)} r={2} fill="#ff4d8d33"/>
      <circle cx={x+p(9.3)} cy={y+p(1.2)} r={2} fill="#ff4d8d33"/>
      {[1,3,5,7,9].map((v,i)=>(
        <line key={i} x1={x+p(v-0.5)} y1={y+p(1)} x2={x+p(v-0.5)} y2={y+p(7)-3} stroke="#ff4d8d44" strokeWidth={0.3} strokeDasharray="2,3"/>
      ))}
    </g>
  );
}
function Toilet({ x, y }) {
  return (
    <g opacity={0.55}>
      <rect x={x} y={y} width={S*1.2} height={S*0.6} rx={1.5} fill="#ff4d8d15" stroke="#ff4d8d" strokeWidth={0.8}/>
      <ellipse cx={x+S*0.6} cy={y+S*1.1} rx={S*0.52} ry={S*0.6} fill="none" stroke="#ff4d8d" strokeWidth={0.8}/>
      <ellipse cx={x+S*0.6} cy={y+S*1.0} rx={S*0.25} ry={S*0.15} fill="none" stroke="#ff4d8d88" strokeWidth={0.4}/>
      <line x1={x+S*0.3} y1={y+S*0.5} x2={x+S*0.9} y2={y+S*0.5} stroke="#ff4d8d66" strokeWidth={0.3}/>
    </g>
  );
}
function Sink({ x, y }) {
  return (
    <g opacity={0.55}>
      <rect x={x} y={y} width={S*1.3} height={S*1.1} rx={4} fill="none" stroke="#ff4d8d" strokeWidth={0.8}/>
      <ellipse cx={x+S*0.65} cy={y+S*0.55} rx={S*0.3} ry={S*0.25} fill="#ff4d8d22" stroke="#ff4d8d" strokeWidth={0.5}/>
      <circle cx={x+S*0.65} cy={y+S*0.25} r={2} fill="#ff4d8d88"/>
      <line x1={x+S*0.65} y1={y+S*0.25} x2={x+S*0.45} y2={y+S*0.3} stroke="#ff4d8d88" strokeWidth={0.4}/>
    </g>
  );
}
function Bathtub({ x, y }) {
  return (
    <g opacity={0.5}>
      <rect x={x} y={y} width={p(3)} height={p(1.8)} rx={4} fill="none" stroke="#ff4d8d" strokeWidth={0.9}/>
      <rect x={x+4} y={y+4} width={p(3)-8} height={p(1.8)-8} rx={3} fill="#ff4d8d0a" stroke="#ff4d8d55" strokeWidth={0.6}/>
      <rect x={x} y={y} width={p(0.6)} height={p(1.8)} rx={2} fill="#ff4d8d15" stroke="#ff4d8d88" strokeWidth={0.5}/>
      <circle cx={x+p(0.3)} cy={y+p(0.9)} r={3} fill="#ff4d8d66"/>
      <line x1={x+p(0.3)} y1={y+p(0.9)} x2={x+p(0.8)} y2={y+p(0.9)} stroke="#ff4d8d88" strokeWidth={0.5}/>
    </g>
  );
}
function Shower({ x, y, w, h }) {
  return (
    <g opacity={0.5}>
      <rect x={x} y={y} width={w} height={h} rx={4} fill="none" stroke="#ff4d8d" strokeWidth={0.8} strokeDasharray="3,2"/>
      <circle cx={x+w*0.5} cy={y+h*0.15} r={4} fill="#ff4d8d33" stroke="#ff4d8d88" strokeWidth={0.4}/>
      <line x1={x+w*0.5} y1={y+h*0.15} x2={x+w*0.5} y2={y+h*0.25} stroke="#ff4d8d88" strokeWidth={0.4}/>
      {[0.3,0.5,0.7].map((v,i)=>(
        <line key={i} x1={x+w*v} y1={y+h*0.25} x2={x+w*v} y2={y+h*0.45} stroke="#ff4d8d44" strokeWidth={0.3} strokeDasharray="1,1"/>
      ))}
      <circle cx={x+w*0.8} cy={y+h*0.8} r={2} fill="#ff4d8d33" stroke="#ff4d8d66" strokeWidth={0.3}/>
    </g>
  );
}
function Laundry({ x, y }) {
  return (
    <g opacity={0.45}>
      <rect x={x} y={y} width={S*1.8} height={S*1.2} rx={2} fill="none" stroke="#ff4d8d" strokeWidth={0.8}/>
      <line x1={x+5} y1={y+S*0.6} x2={x+S*1.8-5} y2={y+S*0.6} stroke="#ff4d8d66" strokeWidth={0.5}/>
      <circle cx={x+S*0.5} cy={y+S*0.3} r={S*0.2} fill="#ff4d8d22" stroke="#ff4d8d88" strokeWidth={0.5}/>
      <circle cx={x+S*1.3} cy={y+S*0.9} r={S*0.2} fill="#ff4d8d22" stroke="#ff4d8d88" strokeWidth={0.5}/>
      <circle cx={x+S*0.9} cy={y+S*0.1} r={2} fill="#ff4d8d44"/>
    </g>
  );
}
function Mirror({ x, y, w, h }) {
  return (
    <g opacity={0.4}>
      <rect x={x} y={y} width={w} height={h} rx={w/2} fill="none" stroke="#ff4d8d" strokeWidth={0.8}/>
      <ellipse cx={x+w/2} cy={y+h/2} rx={w*0.3} ry={h*0.3} fill="#ff4d8d15" stroke="#ff4d8d55" strokeWidth={0.4}/>
      <line x1={x+w*0.3} y1={y+h*0.3} x2={x+w*0.7} y2={y+h*0.7} stroke="#ff4d8d33" strokeWidth={0.4}/>
    </g>
  );
}
function Plant({ x, y, s = 1 }) {
  const r = s * S * 0.4;
  return (
    <g opacity={0.4}>
      <circle cx={x} cy={y} r={r} fill="#ff4d8d0a" stroke="#ff4d8daa" strokeWidth={0.8}/>
      <circle cx={x-r*0.5} cy={y-r*0.5} r={r*0.6} fill="#ff4d8d08" stroke="#ff4d8d88" strokeWidth={0.6}/>
      <circle cx={x+r*0.5} cy={y-r*0.3} r={r*0.55} fill="#ff4d8d08" stroke="#ff4d8d88" strokeWidth={0.6}/>
      <rect x={x-r*0.3} y={y+r*0.2} width={r*0.6} height={r*0.3} rx={1} fill="none" stroke="#ff4d8d88" strokeWidth={0.5}/>
    </g>
  );
}
function PendantLight({ x, y }) {
  return (
    <g opacity={0.4}>
      <circle cx={x} cy={y} r={S*0.4} fill="none" stroke="#ff4d8d99" strokeWidth={0.8} strokeDasharray="2,2"/>
      <circle cx={x} cy={y} r={S*0.15} fill="#ff4d8d33" stroke="#ff4d8d" strokeWidth={0.5}/>
      <line x1={x} y1={y-S*0.8} x2={x} y2={y-S*0.2} stroke="#ff4d8d88" strokeWidth={0.6}/>
      <circle cx={x} cy={y-S*0.9} r={2} fill="#ff4d8d"/>
    </g>
  );
}
function FloorLamp({ x, y }) {
  return (
    <g opacity={0.45}>
      <circle cx={x} cy={y-S*0.4} r={S*0.35} fill="none" stroke="#ff4d8d" strokeWidth={0.7} strokeDasharray="2,1.5"/>
      <line x1={x} y1={y-S*0.2} x2={x} y2={y+S*0.2} stroke="#ff4d8d" strokeWidth={0.8}/>
      <circle cx={x} cy={y+S*0.2} r={S*0.12} fill="#ff4d8d22" stroke="#ff4d8d88" strokeWidth={0.5}/>
      <path d={`M ${x-S*0.25} ${y+S*0.35} L ${x} ${y+S*0.5} L ${x+S*0.25} ${y+S*0.35}`} fill="none" stroke="#ff4d8d88" strokeWidth={0.5}/>
    </g>
  );
}
function Rug({ x, y, w, h, pattern = "stripes" }) {
  return (
    <g opacity={0.22}>
      <rect x={x} y={y} width={w} height={h} rx={6} fill="none" stroke="#ff4d8d44" strokeWidth={0.8} strokeDasharray="4,3"/>
      {pattern === "stripes" && [...Array(7)].map((_,i)=>(
        <line key={i} x1={x+(i+1)*w/8} y1={y} x2={x+(i+1)*w/8} y2={y+h} stroke="#ff4d8d22" strokeWidth={0.6}/>
      ))}
      {pattern === "diamonds" && [...Array(5)].map((_,i)=>(
        <path key={i} d={`M ${x+i*w/5} ${y} L ${x+(i+1)*w/5} ${y+h} M ${x+i*w/5} ${y+h} L ${x+(i+1)*w/5} ${y}`} stroke="#ff4d8d22" strokeWidth={0.4}/>
      ))}
      {pattern === "persian" && (
        <>
          <circle cx={x+w/2} cy={y+h/2} r={h/3} fill="none" stroke="#ff4d8d33" strokeWidth={0.5}/>
          <circle cx={x+w/2} cy={y+h/2} r={h/5} fill="none" stroke="#ff4d8d33" strokeWidth={0.5}/>
        </>
      )}
    </g>
  );
}
function Cabinet({ x, y, w, h, doors = 2 }) {
  return (
    <g opacity={0.45}>
      <rect x={x} y={y} width={w} height={h} rx={1} fill="none" stroke="#ff4d8d" strokeWidth={0.8}/>
      {[...Array(doors-1)].map((_,i)=>(
        <line key={i} x1={x+(i+1)*w/doors} y1={y} x2={x+(i+1)*w/doors} y2={y+h} stroke="#ff4d8d66" strokeWidth={0.5}/>
      ))}
      {[...Array(doors)].map((_,i)=>(
        <circle key={i} cx={x+(i+0.5)*w/doors} cy={y+h/2} r={2} fill="#ff4d8d33" stroke="#ff4d8d88" strokeWidth={0.4}/>
      ))}
    </g>
  );
}
function Staircase({ x, y, label = "STAIRS" }) {
  return (
    <g>
      <rect x={x} y={y} width={p(2.2)} height={p(1.6)} fill="none" stroke="#ff4d8d" strokeWidth={1.5}/>
      {[0.25,0.5,0.75].map((v,i)=>(
        <line key={i} x1={x+p(2.2)*v} y1={y} x2={x+p(2.2)*v} y2={y+p(1.6)} stroke="#ff4d8d66" strokeWidth={0.8}/>
      ))}
      <line x1={x+5} y1={y+5} x2={x+p(2.2)-5} y2={y+p(1.6)-5} stroke="#ff4d8d" strokeWidth={1} strokeDasharray="3,2"/>
      <text x={x+p(1.1)} y={y+p(1.6)+10} textAnchor="middle" fontSize={5.5} fill="#ff4d8d88" fontFamily="'Courier New',monospace" fontWeight="700">{label}</text>
    </g>
  );
}
function WallSconce({ x, y }) {
  return (
    <g opacity={0.4}>
      <circle cx={x} cy={y} r={S*0.18} fill="none" stroke="#ff4d8d99" strokeWidth={0.6}/>
      <circle cx={x} cy={y} r={S*0.07} fill="#ff4d8d33" stroke="#ff4d8d" strokeWidth={0.4}/>
    </g>
  );
}
function CoatRack({ x, y }) {
  return (
    <g opacity={0.4}>
      <circle cx={x} cy={y} r={S*0.2} fill="none" stroke="#ff4d8d" strokeWidth={0.6}/>
      <line x1={x} y1={y} x2={x} y2={y+S*0.8} stroke="#ff4d8d88" strokeWidth={0.6}/>
      {[-0.3,0,0.3].map((angle,i)=>(
        <line key={i} x1={x} y1={y+S*(0.3+i*0.2)} x2={x+angle*S} y2={y+S*(0.6+i*0.1)} stroke="#ff4d8d66" strokeWidth={0.5}/>
      ))}
    </g>
  );
}

function Dim({ x1, y1, x2, y2, label, horiz = true, flip = false }) {
  const mx=(x1+x2)/2, my=(y1+y2)/2;
  const off = flip ? 14 : -14;
  const tx = horiz ? mx : mx+off;
  const ty = horiz ? my+off+4 : my+4;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#ff4d8d44" strokeWidth={0.8}/>
      {horiz ? (
        <>
          <line x1={x1} y1={y1-7} x2={x1} y2={y1+7} stroke="#ff4d8d44" strokeWidth={0.8}/>
          <line x1={x2} y1={y2-7} x2={x2} y2={y2+7} stroke="#ff4d8d44" strokeWidth={0.8}/>
        </>
      ) : (
        <>
          <line x1={x1-7} y1={y1} x2={x1+7} y2={y1} stroke="#ff4d8d44" strokeWidth={0.8}/>
          <line x1={x2-7} y1={y2} x2={x2+7} y2={y2} stroke="#ff4d8d44" strokeWidth={0.8}/>
        </>
      )}
      <text x={tx} y={ty} textAnchor="middle" fontSize={7.5} fill="#ff4d8d88"
        fontFamily="'Courier New',monospace" fontWeight="700">{label}</text>
    </g>
  );
}

// ─── Room configs with detailed info ────────────────────────────────────────
const groundRooms = [
  { 
    id:"bed1",    
    label:"BEDROOM",     
    size:"8 × 12", 
    sqft:96,
    x:0,  y:0,  w:8,  h:12, 
    accent:true,
    description:"Primary bedroom with king bed, built-in wardrobes, and private seating area",
    features:["King-sized bed","Walk-in wardrobe","Reading nook","En-suite access","Hardwood floors"],
    furniture:["Bed","Nightstands (2)","Wardrobe","Bookshelf","Armchair","Floor lamp"],
    color:"#ff4d8d"
  },
  { 
    id:"bed2",    
    label:"BEDROOM",     
    size:"8 × 12", 
    sqft:96,
    x:8,  y:0,  w:8,  h:12, 
    accent:true,
    description:"Guest bedroom with queen bed, study desk, and ample storage",
    features:["Queen-sized bed","Study desk","Built-in wardrobe","Large window","Task lighting"],
    furniture:["Bed","Nightstands (2)","Desk","Wardrobe","Bookshelf","Floor lamp"],
    color:"#ff9ec5"
  },
  { 
    id:"living",  
    label:"LIVING ROOM", 
    size:"16 × 11",
    sqft:176,
    x:0,  y:12, w:16, h:11, 
    accent:true,
    description:"Open-concept living and dining area with modern furnishings and ambient lighting",
    features:["Sectional sofa","Entertainment center","Dining table (6 seats)","Coffee table","Multiple lighting zones"],
    furniture:["Sofa","TV unit","Coffee table","Dining table","Armchairs (2)","Cabinets","Plants (3)"],
    color:"#ff4d8d"
  },
  { 
    id:"kitchen", 
    label:"KITCHEN",     
    size:"14 × 16",
    sqft:224,
    x:16, y:0,  w:14, h:16, 
    accent:false,
    description:"L-shaped kitchen with island, stainless steel appliances, and breakfast nook",
    features:["L-shaped counter","Island with seating","Stainless steel appliances","Farmhouse sink","Breakfast area"],
    furniture:["Kitchen counters","Stove","Microwave","Cabinets","Dining table","Pendant lights"],
    color:"#a55d8d"
  },
  { 
    id:"bath",    
    label:"BATH",        
    size:"14 × 7", 
    sqft:98,
    x:16, y:16, w:14, h:7,  
    accent:false,
    description:"Full bathroom with soaking tub, separate shower, and modern fixtures",
    features:["Soaking tub","Walk-in shower","Double vanity","Storage cabinets","Linen closet"],
    furniture:["Bathtub","Toilet","Sink","Shower","Cabinet","Laundry"],
    color:"#8d5d8d"
  },
];

const secondRooms = [
  { 
    id:"master",  
    label:"MASTER BEDROOM", 
    size:"14 × 12",
    sqft:168,
    x:0,  y:0,  w:14, h:12, 
    accent:true,
    description:"Spacious master suite with king bed, sitting area, and en-suite bathroom",
    features:["King-sized bed","Sitting area","Walk-in closet","En-suite access","Multiple windows"],
    furniture:["Bed","Nightstands (2)","Wardrobe","Desk","Bookshelf","Armchair","Floor lamp"],
    color:"#ff4d8d"
  },
  { 
    id:"bed3",    
    label:"BEDROOM",     
    size:"8 × 12", 
    sqft:96,
    x:14, y:0,  w:8,  h:12, 
    accent:true,
    description:"Cozy bedroom with queen bed and built-in storage",
    features:["Queen-sized bed","Built-in wardrobe","Desk area","Good natural light"],
    furniture:["Bed","Nightstands (2)","Wardrobe","Floor lamp","Plants"],
    color:"#ff9ec5"
  },
  { 
    id:"loft",    
    label:"LOFT / LOUNGE", 
    size:"14 × 11",
    sqft:154,
    x:0,  y:12, w:14, h:11, 
    accent:true,
    description:"Versatile loft space perfect for relaxation, entertainment, or home office",
    features:["Media area","Cozy seating","Bookshelves","Flexible layout","Terrace access"],
    furniture:["Sofa","TV","Coffee table","Bookshelves","Armchairs (2)","Cabinets"],
    color:"#ff4d8d"
  },
  { 
    id:"terrace", 
    label:"TERRACE",     
    size:"8 × 11", 
    sqft:88,
    x:14, y:12, w:8,  h:11, 
    accent:false,
    description:"Open-air terrace with garden planters and outdoor seating",
    features:["Outdoor seating","Garden planters","Privacy screens","Evening lighting"],
    furniture:["Armchairs (2)","Coffee table","Plants (4)","Outdoor rug"],
    color:"#7d8d5d"
  },
  { 
    id:"bath2",   
    label:"EN SUITE BATH", 
    size:"8 × 12", 
    sqft:96,
    x:22, y:0,  w:8,  h:12, 
    accent:false,
    description:"Luxury en-suite bathroom with modern fixtures and finishes",
    features:["Soaking tub","Walk-in shower","Double vanity","Heated floors"],
    furniture:["Bathtub","Toilet","Sink (2)","Shower","Mirror","Cabinets"],
    color:"#8d5d8d"
  },
  { 
    id:"storage", 
    label:"STORAGE",     
    size:"8 × 11", 
    sqft:88,
    x:22, y:12, w:8,  h:11, 
    accent:false,
    description:"Utility room with laundry and ample storage space",
    features:["Laundry area","Storage cabinets","Utility sink","Shelving"],
    furniture:["Cabinets (3)","Laundry","Storage units"],
    color:"#5d5d8d"
  },
];

export default function FloorPlan() {
  const [active, setActive] = useState(null);
  const [floor, setFloor] = useState("ground");
  const [isFlipping, setIsFlipping] = useState(false);
  const rooms = floor === "ground" ? groundRooms : secondRooms;
  const activeRoom = rooms.find(r => r.id === active);
  const ox = p(OX), oy = p(OY);
  const svgW = p(W + OX*2 + 4);
  const svgH = p(H + OY*2 + 4);

  const handleFloorChange = (newFloor) => {
    if (newFloor === floor || isFlipping) return;
    setIsFlipping(true);
    setActive(null);
    setTimeout(() => {
      setFloor(newFloor);
      setTimeout(() => {
        setIsFlipping(false);
      }, 300);
    }, 150);
  };

  // Room details panel component
  const RoomDetailsPanel = ({ room, onClose }) => {
    if (!room) return null;
    
    return (
      <div style={{
        position: "absolute",
        top: "10px",
        right: "10px",
        width: "280px",
        background: "rgba(20,20,20,0.95)",
        backdropFilter: "blur(10px)",
        border: "1px solid #ff4d8d33",
        borderRadius: "8px",
        padding: "1.2rem",
        color: "#fff",
        fontFamily: "'Courier New', monospace",
        zIndex: 10,
        boxShadow: "0 10px 30px rgba(0,0,0,0.5), 0 0 0 1px #ff4d8d22 inset",
        animation: "slideIn 0.3s ease-out"
      }}>
        {/* Header with accent color */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "1rem",
          borderBottom: "1px solid #ff4d8d33",
          paddingBottom: "0.8rem"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{
              width: "8px",
              height: "8px",
              background: room.color || "#ff4d8d",
              borderRadius: "50%",
              boxShadow: `0 0 10px ${room.color || "#ff4d8d"}`
            }}/>
            <h3 style={{ margin: 0, fontSize: "1rem", letterSpacing: "0.15em", fontWeight: 700 }}>
              {room.label}
            </h3>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              color: "#ff4d8d88",
              fontSize: "1.2rem",
              cursor: "pointer",
              padding: "0 5px",
              transition: "color 0.2s"
            }}
            onMouseEnter={(e) => e.target.style.color = "#ff4d8d"}
            onMouseLeave={(e) => e.target.style.color = "#ff4d8d88"}
          >
            ×
          </button>
        </div>

        {/* Room image placeholder with dimensions */}
        <div style={{
          background: "#0c0c0c",
          border: "1px solid #ff4d8d22",
          borderRadius: "4px",
          padding: "0.8rem",
          marginBottom: "1rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}>
          <span style={{ fontSize: "0.7rem", color: "#ff4d8d" }}>{room.size} FT</span>
          <span style={{ fontSize: "1rem", fontWeight: 700, color: "#fff" }}>{room.sqft} SQ FT</span>
        </div>

        {/* Description */}
        <p style={{
          fontSize: "0.65rem",
          lineHeight: "1.5",
          color: "#aaa",
          marginBottom: "1rem",
          padding: "0 0.2rem"
        }}>
          {room.description}
        </p>

        {/* Features */}
        <div style={{ marginBottom: "1rem" }}>
          <div style={{
            fontSize: "0.6rem",
            color: "#ff4d8d",
            letterSpacing: "0.15em",
            marginBottom: "0.5rem"
          }}>
            FEATURES
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
            {room.features.map((feature, i) => (
              <span key={i} style={{
                fontSize: "0.55rem",
                background: "#ff4d8d0c",
                border: "1px solid #ff4d8d22",
                borderRadius: "12px",
                padding: "0.2rem 0.6rem",
                color: "#ddd"
              }}>
                {feature}
              </span>
            ))}
          </div>
        </div>

        {/* Furniture */}
        <div style={{ marginBottom: "1rem" }}>
          <div style={{
            fontSize: "0.6rem",
            color: "#ff4d8d",
            letterSpacing: "0.15em",
            marginBottom: "0.5rem"
          }}>
            FURNISHINGS
          </div>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "0.3rem"
          }}>
            {room.furniture.map((item, i) => (
              <div key={i} style={{
                fontSize: "0.55rem",
                color: "#bbb",
                display: "flex",
                alignItems: "center",
                gap: "4px"
              }}>
                <span style={{ color: "#ff4d8d55" }}>▹</span>
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Floor indicator */}
        <div style={{
          marginTop: "0.8rem",
          paddingTop: "0.8rem",
          borderTop: "1px solid #ff4d8d22",
          display: "flex",
          justifyContent: "space-between",
          fontSize: "0.55rem",
          color: "#555"
        }}>
          <span>{floor === "ground" ? "GROUND FLOOR" : "SECOND FLOOR"}</span>
          <span>CLICK TO DESELECT</span>
        </div>

        <style>{`
          @keyframes slideIn {
            from { opacity: 0; transform: translateX(20px); }
            to { opacity: 1; transform: translateX(0); }
          }
        `}</style>
      </div>
    );
  };

  return (
    <div style={{ fontFamily:"'Courier New',monospace", background:"#070707", minHeight:"100vh", display:"flex", flexDirection:"column", alignItems:"center", padding:"1.5rem 1rem 2rem" }}>

      {/* HEADER */}
      <div style={{ width:"100%", maxWidth:svgW, marginBottom:"0.85rem" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end" }}>
          <div>
            <div style={{ color:"#ff4d8d77", fontSize:"0.52rem", letterSpacing:"0.4em", marginBottom:4 }}>ARCHITECTURAL FLOOR PLAN · SCALE 1:96</div>
            <h1 style={{ color:"#fff", fontSize:"1.5rem", letterSpacing:"0.2em", fontWeight:700, margin:0 }}>
            Mara's <span style={{ color:"#ff4d8d" }}>RESIDENCE</span>
            </h1>
          </div>
          <div style={{ textAlign:"right", lineHeight:2.2 }}>
            <div style={{ color:"#252525", fontSize:"0.5rem", letterSpacing:"0.18em" }}>TWO STORY</div>
            <div style={{ color:"#252525", fontSize:"0.5rem", letterSpacing:"0.18em" }}>3 BD · 2 BA</div>
            <div style={{ color:"#ff4d8d44", fontSize:"0.5rem", letterSpacing:"0.18em" }}>30 × 23 FT · 1,380 SQ FT</div>
          </div>
        </div>
        <div style={{ marginTop:8, height:1, background:"linear-gradient(90deg,#ff4d8d,#ff4d8d44 60%,transparent)" }}/>
        <div style={{ marginTop:2, height:"0.5px", background:"linear-gradient(90deg,#ff4d8d44,transparent 50%)" }}/>
      </div>

      {/* INFO + FLOOR TOGGLE */}
      <div style={{ 
        width:"100%", 
        maxWidth:svgW, 
        display:"flex", 
        alignItems:"center", 
        justifyContent:"space-between", 
        padding:"0.35rem 0.8rem", 
        marginBottom:"0.4rem", 
        background: activeRoom ? "#ff4d8d08" : "transparent", 
        border:`1px solid ${activeRoom ? "#ff4d8d33" : "#141414"}`, 
        borderRadius:2, 
        transition:"all 0.2s", 
        minHeight:34, 
        gap:8 
      }}>
        {activeRoom ? (
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <div style={{ width:5, height:5, background:"#ff4d8d", borderRadius:"50%" }}/>
            <span style={{ color:"#ff4d8d", fontSize:"0.72rem", letterSpacing:"0.2em", fontWeight:700 }}>{activeRoom.label}</span>
            <span style={{ color:"#555", fontSize:"0.6rem" }}>{activeRoom.size} ft · {activeRoom.sqft} sq ft</span>
          </div>
        ) : (
          <span style={{ color:"#1e1e1e", fontSize:"0.55rem", letterSpacing:"0.18em" }}>CLICK ANY ROOM TO INSPECT DETAILS</span>
        )}
        <div style={{ display:"flex", gap:"0.5rem", marginLeft:"auto" }}>
          {["ground","second"].map(f => (
            <button 
              key={f} 
              onClick={() => handleFloorChange(f)} 
              style={{ 
                background: floor===f && !isFlipping ? "#ff4d8d" : "transparent", 
                color: floor===f && !isFlipping ? "#000" : "#ff4d8d", 
                border:"1px solid #ff4d8d", 
                padding:"0.2rem 0.75rem", 
                fontSize:"0.6rem", 
                letterSpacing:"0.1em", 
                cursor: isFlipping ? "wait" : "pointer", 
                borderRadius:"2px", 
                transition:"all 0.2s", 
                fontWeight:600,
                opacity: isFlipping && floor!==f ? 0.5 : 1,
                boxShadow: floor===f && !isFlipping ? "0 0 10px #ff4d8d66" : "none"
              }}
            >
              {f === "ground" ? "GROUND" : "SECOND"}
            </button>
          ))}
        </div>
      </div>

      {/* SVG CONTAINER with flip animation */}
      <div style={{ 
        width:"100%", 
        maxWidth:svgW, 
        border:"1px solid #181818", 
        position:"relative", 
        boxSizing:"border-box",
        perspective: "1500px"
      }}>
        <div style={{ 
          position:"absolute", 
          inset:0, 
          pointerEvents:"none", 
          zIndex:2, 
          backgroundImage:"repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(0,0,0,0.06) 3px,rgba(0,0,0,0.06) 4px)" 
        }}/>
        
        {/* Room Details Panel */}
        {activeRoom && <RoomDetailsPanel room={activeRoom} onClose={() => setActive(null)} />}
        
        <div style={{
          transition: "transform 0.6s cubic-bezier(0.4, 0.0, 0.2, 1), opacity 0.4s ease",
          transform: isFlipping ? "rotateY(90deg) scale(0.95)" : "rotateY(0deg) scale(1)",
          opacity: isFlipping ? 0 : 1,
          transformStyle: "preserve-3d",
          transformOrigin: "center center",
          boxShadow: isFlipping ? "0 0 30px rgba(255,77,141,0.2)" : "none"
        }}>
          <svg viewBox={`0 0 ${svgW} ${svgH}`} width="100%" style={{ display:"block", background:"#0c0c0c" }}>
            <defs>
              <pattern id="grid" width={S} height={S} patternUnits="userSpaceOnUse">
                <path d={`M ${S} 0 L 0 0 0 ${S}`} fill="none" stroke="#131313" strokeWidth={0.4}/>
              </pattern>
            </defs>
            <rect width={svgW} height={svgH} fill="url(#grid)"/>

            {/* ROOMS */}
            {rooms.map(room => {
              const on = active === room.id;
              const rx=ox+p(room.x), ry=oy+p(room.y), rw=p(room.w), rh=p(room.h);
              const cx=rx+rw/2, cy=ry+rh/2;
              return (
                <g key={room.id} style={{ cursor:"pointer" }} onClick={() => setActive(active===room.id?null:room.id)}>
                  <rect x={rx} y={ry} width={rw} height={rh}
                    fill={on?(room.accent?"#ff4d8d1c":"#ff4d8d0f"):(room.accent?"#ff4d8d07":"transparent")}
                    style={{ transition:"fill 0.15s" }}/>
                  <rect x={rx} y={ry} width={rw} height={rh} fill="none"
                    stroke={on?"#ff4d8d":room.accent?"#ff4d8d55":"#252525"}
                    strokeWidth={on?2.2:1.4} style={{ transition:"all 0.15s" }}/>
                  {on && [[rx,ry,14,0,0,14],[rx+rw,ry,-14,0,0,14],[rx,ry+rh,14,0,0,-14],[rx+rw,ry+rh,-14,0,0,-14]].map(([bx,by,ax,ay,bx2,by2],i)=>(
                    <g key={i}>
                      <line x1={bx} y1={by} x2={bx+ax} y2={by+ay} stroke="#ff4d8d" strokeWidth={3}/>
                      <line x1={bx} y1={by} x2={bx+bx2} y2={by+by2} stroke="#ff4d8d" strokeWidth={3}/>
                    </g>
                  ))}
                  <text x={cx} y={cy-7} textAnchor="middle" fontSize={room.w>=14?10:8.5}
                    fontFamily="'Courier New',monospace" letterSpacing="0.1em" fontWeight="700"
                    fill={on?"#ff4d8d":room.accent?"#ff9ec5aa":"#4a4a4a"}
                    style={{ transition:"fill 0.15s", userSelect:"none" }}>{room.label}</text>
                  <text x={cx} y={cy+6} textAnchor="middle" fontSize={6.5}
                    fontFamily="'Courier New',monospace" letterSpacing="0.05em"
                    fill={on?"#ff9ec5":"#2e2e2e"}
                    style={{ transition:"fill 0.15s", userSelect:"none" }}>{room.size} ft</text>
                </g>
              );
            })}

            {/* ── OUTER WALL ── */}
            <rect x={ox} y={oy} width={p(W)} height={p(H)} fill="none" stroke="#ff4d8d" strokeWidth={4}/>

            {floor === "ground" ? (
              <g>
                {/* GROUND INTERIOR WALLS */}
                <line x1={ox+p(8)}  y1={oy}       x2={ox+p(8)}  y2={oy+p(12)} stroke="#ff4d8d" strokeWidth={3.5}/>
                <line x1={ox+p(16)} y1={oy}       x2={ox+p(16)} y2={oy+p(H)}  stroke="#ff4d8d" strokeWidth={3.5}/>
                <line x1={ox}       y1={oy+p(12)} x2={ox+p(16)} y2={oy+p(12)} stroke="#ff4d8d" strokeWidth={3.5}/>
                <line x1={ox+p(16)} y1={oy+p(16)} x2={ox+p(W)}  y2={oy+p(16)} stroke="#ff4d8d" strokeWidth={3.5}/>

                {/* GROUND WINDOWS */}
                <WinH x={ox+p(1.2)} y={oy} len={2.5}/>
                <WinH x={ox+p(9.5)} y={oy} len={2.5}/>
                <WinH x={ox+p(20)}  y={oy} len={3}/>
                <WinV x={ox}        y={oy+p(3)}  len={2.5}/>
                <WinV x={ox}        y={oy+p(14)} len={3}/>
                <WinV x={ox+p(W)}   y={oy+p(3.5)} len={2.5}/>
                <WinV x={ox+p(W)}   y={oy+p(9)}   len={2.5}/>
                <WinV x={ox+p(W)}   y={oy+p(18)}  len={2}/>
                <WinH x={ox+p(3)}   y={oy+p(H)} len={3}/>
                <WinH x={ox+p(20)}  y={oy+p(H)} len={2.5}/>

                {/* GROUND DOORS */}
                <Door wx={ox+p(7.5)} wy={oy+p(12)} axis="h" hinge="end"   swing="neg" size={2}/>
                <Door wx={ox+p(8.5)} wy={oy+p(12)} axis="h" hinge="start" swing="neg" size={2}/>
                <Door wx={ox+p(16)}  wy={oy+p(14)} axis="v" hinge="end"   swing="pos" size={2}/>
                <Door wx={ox+p(16)}  wy={oy+p(16.5)} axis="v" hinge="start" swing="pos" size={2}/>
                <Door wx={ox+p(7)}   wy={oy+p(H)} axis="h" hinge="start" swing="neg" size={2.2}/>

                {/* BEDROOM 1 furniture */}
                <Rug x={ox+p(0.8)} y={oy+p(2)} w={p(4.8)} h={p(6)} pattern="persian"/>
                <Bed x={ox+p(0.4)} y={oy+p(1)} w={p(5.5)} h={p(7.5)}/>
                <NightStand x={ox+p(0.4)}  y={oy+p(8.8)}/>
                <NightStand x={ox+p(4.7)}  y={oy+p(8.8)}/>
                <Wardrobe   x={ox+p(5.8)}  y={oy+p(0.4)} w={p(2)}   h={p(5.5)} doors={3}/>
                <Bookshelf  x={ox+p(0.4)}  y={oy+p(10.2)} w={p(2)}  h={p(1.5)} shelves={2}/>
                <Armchair   x={ox+p(3.5)}  y={oy+p(10.2)}/>
                <FloorLamp  x={ox+p(2.2)}  y={oy+p(9.5)}/>
                <WallSconce x={ox+p(1)}    y={oy+p(5)}/>
                <WallSconce x={ox+p(6)}    y={oy+p(5)}/>
                <Plant      x={ox+p(7.3)}  y={oy+p(11.2)} s={1.2}/>

                {/* BEDROOM 2 furniture */}
                <Rug x={ox+p(8.8)} y={oy+p(2.5)} w={p(4.8)} h={p(5)} pattern="diamonds"/>
                <Bed x={ox+p(8.4)} y={oy+p(1)} w={p(5.5)} h={p(7.5)}/>
                <NightStand x={ox+p(8.4)}  y={oy+p(8.8)}/>
                <NightStand x={ox+p(12.7)} y={oy+p(8.8)}/>
                <Desk       x={ox+p(8.4)}  y={oy+p(0.4)} w={p(4)} h={p(2.8)}/>
                <Wardrobe   x={ox+p(12.8)} y={oy+p(4)}   w={p(1.2)} h={p(4.5)} doors={2}/>
                <FloorLamp  x={ox+p(13.5)} y={oy+p(9)}/>
                <WallSconce x={ox+p(9)}    y={oy+p(5)}/>
                <WallSconce x={ox+p(14)}   y={oy+p(5)}/>
                <Plant      x={ox+p(14.5)} y={oy+p(1.2)} s={0.8}/>

                {/* LIVING ROOM furniture */}
                <Rug x={ox+p(1)} y={oy+p(14)} w={p(7)} h={p(3.5)} pattern="stripes"/>
                <TV         x={ox+p(0.4)}  y={oy+p(12.3)} w={p(6)}/>
                <Sofa       x={ox+p(0.5)}  y={oy+p(14.5)} w={p(11)} h={p(4)}/>
                <CoffeeTable x={ox+p(3)}   y={oy+p(18.2)} w={p(5)} h={p(2.5)}/>
                <DiningTable x={ox+p(8.5)} y={oy+p(18.5)} w={p(5)} h={p(3)}/>
                <Armchair   x={ox+p(11.5)} y={oy+p(15.2)}/>
                <Armchair   x={ox+p(13.5)} y={oy+p(17)}/>
                <Cabinet    x={ox+p(0.4)}  y={oy+p(19)}   w={p(2)} h={p(1.5)} doors={2}/>
                <PendantLight x={ox+p(5)}  y={oy+p(16)}/>
                <PendantLight x={ox+p(11)} y={oy+p(16)}/>
                <FloorLamp  x={ox+p(14)}   y={oy+p(14.2)}/>
                <Plant      x={ox+p(0.8)}  y={oy+p(22.5)} s={1.2}/>
                <Plant      x={ox+p(14.8)} y={oy+p(22.5)} s={1.2}/>
                <Plant      x={ox+p(7)}    y={oy+p(13)}   s={0.8}/>

                {/* KITCHEN furniture */}
                <KitchenL   x={ox+p(16.4)} y={oy+p(0.4)}/>
                <DiningTable x={ox+p(22)}  y={oy+p(9)}  w={p(5)} h={p(3)}/>
                <Cabinet    x={ox+p(17)}   y={oy+p(9)}  w={p(2.5)} h={p(1.8)} doors={3}/>
                <Cabinet    x={ox+p(20)}   y={oy+p(9)}  w={p(2.5)} h={p(1.8)} doors={2}/>
                <PendantLight x={ox+p(24)} y={oy+p(11)}/>
                <Plant      x={ox+p(28.8)} y={oy+p(8)} s={1.2}/>
                <Plant      x={ox+p(17.5)} y={oy+p(2)} s={0.8}/>

                {/* BATH furniture */}
                <Bathtub    x={ox+p(17)}   y={oy+p(17)}/>
                <Toilet     x={ox+p(21.5)} y={oy+p(17)}/>
                <Sink       x={ox+p(25)}   y={oy+p(17)}/>
                <Shower     x={ox+p(19)}   y={oy+p(20.5)} w={p(2.5)} h={p(2)}/>
                <Cabinet    x={ox+p(22.5)} y={oy+p(20)}  w={p(2)} h={p(1.5)} doors={2}/>
                <Mirror     x={ox+p(25.5)} y={oy+p(17.5)} w={p(1.2)} h={p(1)}/>
                <Laundry    x={ox+p(27)}   y={oy+p(21)}/>
                <WallSconce x={ox+p(18)}   y={oy+p(18)}/>
                <WallSconce x={ox+p(27)}   y={oy+p(19)}/>
                <Plant      x={ox+p(28.8)} y={oy+p(21.5)} s={1}/>

                {/* ENTRY */}
                <CoatRack x={ox+p(5)} y={oy+p(23.5)}/>
                <Mirror   x={ox+p(6.5)} y={oy+p(23)} w={p(1.5)} h={p(1)}/>
                <Plant    x={ox+p(3)} y={oy+p(23.2)} s={1.2}/>
                <Staircase x={ox+p(2.5)} y={oy+p(21.5)} label="STAIRS UP"/>
              </g>
            ) : (
              <g>
                {/* SECOND FLOOR INTERIOR WALLS */}
                <line x1={ox+p(14)} y1={oy}       x2={ox+p(14)} y2={oy+p(H)}  stroke="#ff4d8d" strokeWidth={3.5}/>
                <line x1={ox+p(22)} y1={oy}       x2={ox+p(22)} y2={oy+p(H)}  stroke="#ff4d8d" strokeWidth={3.5}/>
                <line x1={ox}       y1={oy+p(12)} x2={ox+p(22)} y2={oy+p(12)} stroke="#ff4d8d" strokeWidth={3.5}/>

                {/* SECOND FLOOR WINDOWS */}
                <WinH x={ox+p(2)}   y={oy}       len={3}/>
                <WinH x={ox+p(8)}   y={oy}       len={2.5}/>
                <WinH x={ox+p(15)}  y={oy}       len={2.5}/>
                <WinH x={ox+p(23)}  y={oy}       len={2.5}/>
                <WinV x={ox}        y={oy+p(3)}  len={3}/>
                <WinV x={ox}        y={oy+p(14)} len={3}/>
                <WinV x={ox+p(W)}   y={oy+p(3)}  len={2.5}/>
                <WinV x={ox+p(W)}   y={oy+p(15)} len={2.5}/>
                <WinH x={ox+p(2)}   y={oy+p(H)}  len={3}/>
                <WinH x={ox+p(22)}  y={oy+p(H)}  len={2}/>
                {/* Terrace glass wall (dashed) */}
                <line x1={ox+p(14)} y1={oy+p(12)} x2={ox+p(22)} y2={oy+p(12)}
                  stroke="#ff4d8d88" strokeWidth={1.5} strokeDasharray="4,3"/>

                {/* SECOND FLOOR DOORS */}
                <Door wx={ox+p(12.5)} wy={oy+p(12)} axis="h" hinge="end"   swing="neg" size={2}/>
                <Door wx={ox+p(14.5)} wy={oy+p(12)} axis="h" hinge="start" swing="neg" size={2}/>
                <Door wx={ox+p(22)}   wy={oy+p(5)}  axis="v" hinge="end"   swing="neg" size={2}/>
                <Door wx={ox+p(22)}   wy={oy+p(16.5)} axis="v" hinge="start" swing="neg" size={1.8}/>
                <Door wx={ox+p(14)}   wy={oy+p(16)}  axis="v" hinge="end"   swing="pos" size={1.8}/>

                {/* MASTER BEDROOM */}
                <Rug x={ox+p(0.8)} y={oy+p(1.5)} w={p(8)} h={p(7)} pattern="persian"/>
                <Bed x={ox+p(0.4)} y={oy+p(1)}   w={p(7)} h={p(9)}/>
                <NightStand x={ox+p(0.4)}  y={oy+p(10.2)}/>
                <NightStand x={ox+p(5.8)}  y={oy+p(10.2)}/>
                <Wardrobe   x={ox+p(8.5)}  y={oy+p(0.4)} w={p(3)} h={p(6)} doors={4}/>
                <Desk       x={ox+p(8.5)}  y={oy+p(7)}   w={p(4)} h={p(3)}/>
                <Bookshelf  x={ox+p(0.4)}  y={oy+p(11.5)} w={p(3)} h={p(1.5)} shelves={2}/>
                <Armchair   x={ox+p(4)}    y={oy+p(11)}/>
                <FloorLamp  x={ox+p(2.5)}  y={oy+p(10.5)}/>
                <WallSconce x={ox+p(1)}    y={oy+p(5)}/>
                <WallSconce x={ox+p(10)}   y={oy+p(5)}/>
                <PendantLight x={ox+p(5)}  y={oy+p(6)}/>
                <Plant      x={ox+p(13.2)} y={oy+p(11.2)} s={1.2}/>
                <Plant      x={ox+p(0.8)}  y={oy+p(0.8)}  s={0.8}/>

                {/* BEDROOM 3 */}
                <Rug x={ox+p(14.5)} y={oy+p(1.5)} w={p(5)} h={p(5.5)} pattern="diamonds"/>
                <Bed x={ox+p(14.4)} y={oy+p(1)}   w={p(5.5)} h={p(7.5)}/>
                <NightStand x={ox+p(14.4)} y={oy+p(8.8)}/>
                <NightStand x={ox+p(18.7)} y={oy+p(8.8)}/>
                <Wardrobe   x={ox+p(14.4)} y={oy+p(0.4)} w={p(4)} h={p(2.5)} doors={3}/>
                <FloorLamp  x={ox+p(20.5)} y={oy+p(1.2)}/>
                <WallSconce x={ox+p(15)}   y={oy+p(5)}/>
                <WallSconce x={ox+p(20.5)} y={oy+p(5)}/>
                <Plant      x={ox+p(20.8)} y={oy+p(11.2)} s={0.9}/>

                {/* LOFT / LOUNGE */}
                <Rug x={ox+p(0.8)} y={oy+p(13.8)} w={p(7)} h={p(3.8)} pattern="stripes"/>
                <TV         x={ox+p(0.4)}  y={oy+p(12.3)} w={p(7)}/>
                <Sofa       x={ox+p(0.5)}  y={oy+p(14.5)} w={p(11)} h={p(4)}/>
                <CoffeeTable x={ox+p(3)}   y={oy+p(18.8)} w={p(5)} h={p(2.5)}/>
                <Bookshelf  x={ox+p(0.4)}  y={oy+p(20.8)} w={p(3.5)} h={p(1.8)} shelves={2}/>
                <Cabinet    x={ox+p(4.2)}  y={oy+p(21)}   w={p(2.5)} h={p(1.6)} doors={2}/>
                <Armchair   x={ox+p(11.5)} y={oy+p(15)}/>
                <Armchair   x={ox+p(12)}   y={oy+p(17.5)}/>
                <PendantLight x={ox+p(5)}  y={oy+p(16.5)}/>
                <PendantLight x={ox+p(10)} y={oy+p(16.5)}/>
                <FloorLamp  x={ox+p(13)}   y={oy+p(21.5)}/>
                <Plant      x={ox+p(0.8)}  y={oy+p(22.5)} s={1.2}/>
                <Plant      x={ox+p(13.2)} y={oy+p(22.5)} s={1.0}/>
                <Staircase  x={ox+p(2.5)}  y={oy+p(21.5)} label="STAIRS DN"/>

                {/* TERRACE */}
                <g opacity={0.7}>
                  {[...Array(8)].map((_,i)=>(
                    <line key={i} x1={ox+p(14)} y1={oy+p(12+i*1.4)} x2={ox+p(22)} y2={oy+p(12+i*1.4)} stroke="#ff4d8d11" strokeWidth={0.5}/>
                  ))}
                  <Plant x={ox+p(15)}  y={oy+p(13.5)} s={1.5}/>
                  <Plant x={ox+p(20.5)} y={oy+p(13.5)} s={1.5}/>
                  <Plant x={ox+p(15)}  y={oy+p(21)}   s={1.3}/>
                  <Plant x={ox+p(20.5)} y={oy+p(21)}  s={1.3}/>
                  <Plant x={ox+p(17.8)} y={oy+p(17)}  s={1.8}/>
                  <Armchair x={ox+p(15.2)} y={oy+p(15.5)}/>
                  <Armchair x={ox+p(19.5)} y={oy+p(15.5)}/>
                  <CoffeeTable x={ox+p(16.8)} y={oy+p(15.8)} w={p(2)} h={p(1.5)}/>
                  <rect x={ox+p(14)+2} y={oy+p(12)+2} width={p(8)-4} height={p(11)-4} fill="none" stroke="#ff4d8d33" strokeWidth={0.8} strokeDasharray="3,3"/>
                  <text x={ox+p(18)} y={oy+p(22.5)} textAnchor="middle" fontSize={5.5}
                    fill="#ff4d8d44" fontFamily="'Courier New',monospace" letterSpacing="0.1em">OPEN TERRACE</text>
                </g>

                {/* EN SUITE BATH */}
                <Bathtub x={ox+p(22.4)} y={oy+p(0.5)}/>
                <Toilet  x={ox+p(22.4)} y={oy+p(5.2)}/>
                <Sink    x={ox+p(26)}   y={oy+p(0.6)}/>
                <Shower  x={ox+p(26)}   y={oy+p(3.5)} w={p(2.5)} h={p(2.5)}/>
                <Mirror  x={ox+p(26.5)} y={oy+p(1.8)} w={p(1.2)} h={p(1)}/>
                <Cabinet x={ox+p(22.4)} y={oy+p(7.5)} w={p(2)} h={p(1.5)} doors={2}/>
                <WallSconce x={ox+p(23)} y={oy+p(3)}/>
                <WallSconce x={ox+p(28)} y={oy+p(3)}/>
                <Plant   x={ox+p(28.5)} y={oy+p(7.5)} s={0.9}/>

                {/* STORAGE */}
                <Cabinet x={ox+p(22.4)} y={oy+p(12.5)} w={p(7)} h={p(2.5)} doors={4}/>
                <Cabinet x={ox+p(22.4)} y={oy+p(15.5)} w={p(7)} h={p(2.5)} doors={4}/>
                <Cabinet x={ox+p(22.4)} y={oy+p(18.5)} w={p(7)} h={p(2.5)} doors={4}/>
                <Laundry x={ox+p(22.4)} y={oy+p(21.2)}/>
                <text x={ox+p(26)} y={oy+p(20.5)} textAnchor="middle" fontSize={5.5}
                  fill="#ff4d8d44" fontFamily="'Courier New',monospace" letterSpacing="0.12em">LAUNDRY + STORAGE</text>
              </g>
            )}

            {/* DIMENSION LINES */}
            <Dim x1={ox}        y1={oy-p(2.8)} x2={ox+p(30)}      y2={oy-p(2.8)} label="30'-0″" horiz/>
            <Dim x1={ox}        y1={oy-p(1.4)} x2={ox+p(8)}       y2={oy-p(1.4)} label="8'-0″"  horiz/>
            <Dim x1={ox+p(8)}   y1={oy-p(1.4)} x2={ox+p(16)}      y2={oy-p(1.4)} label="8'-0″"  horiz/>
            <Dim x1={ox+p(16)}  y1={oy-p(1.4)} x2={ox+p(30)}      y2={oy-p(1.4)} label="14'-0″" horiz/>
            <Dim x1={ox-p(1.6)} y1={oy}        x2={ox-p(1.6)}     y2={oy+p(12)}  label="12'-0″" horiz={false}/>
            <Dim x1={ox+p(30)+p(2.8)} y1={oy}  x2={ox+p(30)+p(2.8)} y2={oy+p(23)} label="23'-0″" horiz={false} flip/>
            <Dim x1={ox+p(30)+p(1.4)} y1={oy}  x2={ox+p(30)+p(1.4)} y2={oy+p(16)} label="16'-0″" horiz={false} flip/>
            <Dim x1={ox+p(30)+p(1.4)} y1={oy+p(16)} x2={ox+p(30)+p(1.4)} y2={oy+p(23)} label="7'-0″" horiz={false} flip/>

            {/* COMPASS */}
            <g transform={`translate(${ox+p(28.3)},${oy+p(21.5)})`}>
              <circle cx={0} cy={0} r={S*1.15} fill="#0c0c0c" stroke="#ff4d8d33" strokeWidth={0.9}/>
              <line x1={0} y1={-S*0.85} x2={0} y2={S*0.85} stroke="#ff4d8d33" strokeWidth={0.7}/>
              <line x1={-S*0.85} y1={0} x2={S*0.85} y2={0} stroke="#ff4d8d33" strokeWidth={0.7}/>
              <polygon points={`0,${-S*0.78} ${S*0.28},0 0,${S*0.25}`} fill="#ff4d8d" opacity={0.9}/>
              <polygon points={`0,${S*0.78} ${-S*0.28},0 0,${-S*0.25}`} fill="#ff4d8d30"/>
              <text x={0} y={-S*0.9} textAnchor="middle" fontSize={6} fill="#ff4d8d"
                fontFamily="'Courier New',monospace" fontWeight="700">N</text>
            </g>

            {/* SCALE BAR */}
            <g transform={`translate(${ox},${oy+p(H)+p(1.5)})`}>
              {[0,2,4,6,8,10].map(v=>(
                <rect key={v} x={p(v)} y={-5} width={p(2)} height={10}
                  fill={v%4===0?"#ff4d8d30":"#ff4d8d10"} stroke="#ff4d8d44" strokeWidth={0.5}/>
              ))}
              {[0,5,10].map(v=>(
                <text key={v} x={p(v)} y={14} textAnchor="middle" fontSize={6}
                  fill="#3a3a3a" fontFamily="'Courier New',monospace">
                  {v===0?"0":v===5?"10'":"20'"}
                </text>
              ))}
            </g>

            <text x={ox+p(W)} y={oy+p(H)+p(2.2)} textAnchor="end" fontSize={5}
              fill="#1e1e1e" fontFamily="'Courier New',monospace" letterSpacing="0.15em">
              {floor==="ground"?"GROUND FLOOR · 690 SQ FT":"SECOND FLOOR · 690 SQ FT"} · REV 02 · NOT FOR CONSTRUCTION
            </text>
          </svg>
        </div>
      </div>

      {/* LEGEND */}
      <div style={{ width:"100%", maxWidth:svgW, display:"flex", gap:"1.2rem", flexWrap:"wrap", marginTop:"0.6rem", padding:"0.5rem 0.75rem", borderTop:"1px solid #131313" }}>
        {[
          { sym:"◐", col:"#ff4d8d",   label:"DOOR + SWING" },
          { sym:"═", col:"#ff4d8d",   label:"WINDOW" },
          { sym:"▭", col:"#ff4d8d66", label:"FURNITURE" },
          { sym:"↔", col:"#ff4d8d55", label:"DIMENSIONS" },
          { sym:"💡",col:"#ff4d8d99", label:"LIGHTING" },
          { sym:"🌿",col:"#ff4d8d88", label:"PLANTS / DECOR" },
        ].map(item=>(
          <div key={item.label} style={{ display:"flex", alignItems:"center", gap:5 }}>
            <span style={{ color:item.col, fontSize:"0.7rem" }}>{item.sym}</span>
            <span style={{ color:"#2a2a2a", fontSize:"0.52rem", letterSpacing:"0.12em" }}>{item.label}</span>
          </div>
        ))}
        <div style={{ marginLeft:"auto", color:"#1a1a1a", fontSize:"0.48rem", letterSpacing:"0.1em", alignSelf:"center" }}>
          RESIDENCE NO.2 · 30 × 23 FT · TWO STORY
        </div>
      </div>

      <style>{`
        @keyframes flipIn {
          0% { transform: rotateY(90deg) scale(0.9); opacity: 0; }
          100% { transform: rotateY(0deg) scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}