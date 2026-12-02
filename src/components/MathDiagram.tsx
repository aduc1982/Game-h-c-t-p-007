import React from 'react';
import { DiagramId } from '../types/game';

interface MathDiagramProps {
  diagram: DiagramId;
}

export const MathDiagram: React.FC<MathDiagramProps> = ({ diagram }) => {
  return (
    <div className="rounded-xl border border-slate-800 bg-[#0A1324] p-4 flex flex-col items-center justify-center">
      {diagram === 'parallel-angles-4' && <ParallelAnglesFourSvg />}
      {diagram === 'intersecting-bisector' && <IntersectingBisectorSvg />}
      {diagram === 'parallel-bisector-lock' && <ParallelBisectorLockSvg />}
      {diagram === 'isosceles-altitude' && <IsoscelesAltitudeSvg />}
      {diagram === 'isosceles-angle-bisector' && <IsoscelesAngleBisectorSvg />}
      {diagram === 'line-chart-temp' && <LineChartTempSvg />}
      {diagram === 'pie-chart-sports' && <PieChartSportsSvg />}
      {diagram === 'triangular-prism' && <TriangularPrismSvg />}
      {diagram === 'triangle-inequality' && <TriangleInequalitySvg />}
    </div>
  );
};

const ParallelAnglesFourSvg: React.FC = () => (
  <svg
    viewBox="0 0 440 240"
    className="w-full max-w-[440px] h-auto"
    role="img"
    aria-label="Hai đường thẳng song song xy và zt bị cắt bởi đường thẳng c tại A và B"
  >
    {/* Parallel line xy */}
    <line x1="46" y1="75" x2="394" y2="75" stroke="#38BDF8" strokeWidth="2.2" />
    <text x="26" y="80" fill="#94A3B8" fontSize="14" fontWeight="600">
      x
    </text>
    <text x="404" y="80" fill="#94A3B8" fontSize="14" fontWeight="600">
      y
    </text>

    {/* Parallel line zt */}
    <line x1="46" y1="170" x2="394" y2="170" stroke="#38BDF8" strokeWidth="2.2" />
    <text x="26" y="175" fill="#94A3B8" fontSize="14" fontWeight="600">
      z
    </text>
    <text x="404" y="175" fill="#94A3B8" fontSize="14" fontWeight="600">
      t
    </text>

    {/* Parallel tick arrows */}
    <path d="M 355 70 L 365 75 L 355 80" fill="none" stroke="#38BDF8" strokeWidth="1.8" />
    <path d="M 355 165 L 365 170 L 355 175" fill="none" stroke="#38BDF8" strokeWidth="1.8" />

    {/* Transversal c: from (284, 18) to (156, 222) */}
    <line x1="284" y1="18" x2="156" y2="222" stroke="#F59E0B" strokeWidth="2.2" />
    <text x="292" y="28" fill="#FBBF24" fontSize="14" fontWeight="700">
      c
    </text>

    {/* Intersection A: (248.2, 75), B: (188.6, 170) */}
    <circle cx="248.2" cy="75" r="4" fill="#F8FAFC" />
    <circle cx="188.6" cy="170" r="4" fill="#F8FAFC" />

    {/* Angle labels around A */}
    <text x="272" y="57" fill="#E2E8F0" fontSize="13" fontWeight="600" className="font-mono-math">
      A1
    </text>
    <text x="220" y="57" fill="#94A3B8" fontSize="13" fontWeight="500" className="font-mono-math">
      A2
    </text>
    <text x="205" y="100" fill="#E2E8F0" fontSize="13" fontWeight="600" className="font-mono-math">
      A3
    </text>
    <text x="255" y="100" fill="#E2E8F0" fontSize="13" fontWeight="600" className="font-mono-math">
      A4
    </text>
    <text x="242" y="42" fill="#38BDF8" fontSize="13" fontWeight="700">
      A
    </text>

    {/* Angle labels around B */}
    <text x="213" y="153" fill="#E2E8F0" fontSize="13" fontWeight="600" className="font-mono-math">
      B1
    </text>
    <text x="160" y="153" fill="#94A3B8" fontSize="13" fontWeight="500" className="font-mono-math">
      B2
    </text>
    <text x="145" y="196" fill="#94A3B8" fontSize="13" fontWeight="500" className="font-mono-math">
      B3
    </text>
    <text x="195" y="196" fill="#94A3B8" fontSize="13" fontWeight="500" className="font-mono-math">
      B4
    </text>
    <text x="182" y="213" fill="#38BDF8" fontSize="13" fontWeight="700">
      B
    </text>
  </svg>
);

const IntersectingBisectorSvg: React.FC = () => {
  // O at (220, 118), line ab horizontal, line cd at 54 deg
  // Oc: up-left (-cos 54, -sin 54) -> (-0.5878, -0.8090)
  // Od: down-right (+0.5878, +0.8090)
  // Om: bisector of bOd (+cos 27, +sin 27) -> (+0.8910, +0.4540)
  return (
    <svg
      viewBox="0 0 440 235"
      className="w-full max-w-[440px] h-auto"
      role="img"
      aria-label="Hai đường thẳng ab và cd cắt nhau tại O với tia phân giác Om của góc bOd"
    >
      {/* Line ab */}
      <line x1="48" y1="118" x2="392" y2="118" stroke="#38BDF8" strokeWidth="2.2" />
      <text x="30" y="122" fill="#94A3B8" fontSize="14" fontWeight="600">
        a
      </text>
      <text x="402" y="122" fill="#94A3B8" fontSize="14" fontWeight="600">
        b
      </text>

      {/* Line cd */}
      <line x1="152" y1="25" x2="288" y2="211" stroke="#38BDF8" strokeWidth="2.2" />
      <text x="138" y="24" fill="#94A3B8" fontSize="14" fontWeight="600">
        c
      </text>
      <text x="294" y="220" fill="#94A3B8" fontSize="14" fontWeight="600">
        d
      </text>

      {/* Ray Om */}
      <line
        x1="220"
        y1="118"
        x2="362"
        y2="190"
        stroke="#F59E0B"
        strokeWidth="2.2"
        strokeDasharray="6 4"
      />
      <text x="370" y="196" fill="#FBBF24" fontSize="14" fontWeight="700">
        m
      </text>

      {/* 54 degree arc on angle aOc (from 180 deg to 234 deg in SVG) */}
      <path
        d="M 184 118 A 36 36 0 0 1 198.8 88.9"
        fill="none"
        stroke="#2DD4BF"
        strokeWidth="2"
      />
      <text x="148" y="96" fill="#2DD4BF" fontSize="13" fontWeight="700" className="font-mono-math">
        54°
      </text>

      {/* Bisector equal arcs on bOm and mOd */}
      <path
        d="M 256 118 A 36 36 0 0 1 252.1 134.3"
        fill="none"
        stroke="#FBBF24"
        strokeWidth="1.8"
      />
      <path
        d="M 255.6 136.1 A 40 40 0 0 1 243.5 150.4"
        fill="none"
        stroke="#FBBF24"
        strokeWidth="1.8"
      />

      {/* Target obtuse angle aOm via bottom */}
      <path
        d="M 176 118 A 44 44 0 0 0 259.2 138"
        fill="none"
        stroke="#F43F5E"
        strokeWidth="2"
        strokeDasharray="3 3"
      />
      <text x="195" y="180" fill="#FB7185" fontSize="13" fontWeight="700">
        ∠aOm = ?
      </text>

      <circle cx="220" cy="118" r="4" fill="#F8FAFC" />
      <text x="215" y="103" fill="#F8FAFC" fontSize="13" fontWeight="700">
        O
      </text>
    </svg>
  );
};

const ParallelBisectorLockSvg: React.FC = () => {
  // xy at y=62, zt at y=184
  // A(198, 62), B(242, 184) -> angle yAB ≈ 70°
  // Am bisects xAB (110° -> 55° from Ax)
  return (
    <svg
      viewBox="0 0 440 240"
      className="w-full max-w-[440px] h-auto"
      role="img"
      aria-label="Hai đường thẳng song song xy và zt với đoạn AB tạo góc yAB bằng 70 độ và tia phân giác Am"
    >
      {/* xy */}
      <line x1="48" y1="62" x2="392" y2="62" stroke="#38BDF8" strokeWidth="2.2" />
      <text x="30" y="66" fill="#94A3B8" fontSize="14" fontWeight="600">
        x
      </text>
      <text x="402" y="66" fill="#94A3B8" fontSize="14" fontWeight="600">
        y
      </text>

      {/* zt */}
      <line x1="48" y1="184" x2="392" y2="184" stroke="#38BDF8" strokeWidth="2.2" />
      <text x="30" y="188" fill="#94A3B8" fontSize="14" fontWeight="600">
        z
      </text>
      <text x="402" y="188" fill="#94A3B8" fontSize="14" fontWeight="600">
        t
      </text>

      {/* Parallel indicators */}
      <path d="M 355 57 L 365 62 L 355 67" fill="none" stroke="#38BDF8" strokeWidth="1.8" />
      <path d="M 355 179 L 365 184 L 355 189" fill="none" stroke="#38BDF8" strokeWidth="1.8" />

      {/* Segment AB */}
      <line x1="198" y1="62" x2="242" y2="184" stroke="#E2E8F0" strokeWidth="2.4" />

      {/* Bisector Am: from A(198,62) down-left at 125° from +x -> dx = cos(125)*145=-83, dy = sin(125)*145=119 */}
      <line
        x1="198"
        y1="62"
        x2="115"
        y2="181"
        stroke="#F59E0B"
        strokeWidth="2.2"
        strokeDasharray="6 4"
      />
      <text x="98" y="196" fill="#FBBF24" fontSize="14" fontWeight="700">
        m
      </text>

      {/* Angle 70° arc at yAB */}
      <path
        d="M 232 62 A 34 34 0 0 1 209.6 93.9"
        fill="none"
        stroke="#2DD4BF"
        strokeWidth="2"
      />
      <text x="234" y="92" fill="#2DD4BF" fontSize="13" fontWeight="700" className="font-mono-math">
        70°
      </text>

      {/* Bisector arcs for xAm and mAB */}
      <path
        d="M 164 62 A 34 34 0 0 0 178.5 89.8"
        fill="none"
        stroke="#FBBF24"
        strokeWidth="1.8"
      />
      <path
        d="M 176.2 93.1 A 38 38 0 0 0 211 97.7"
        fill="none"
        stroke="#FBBF24"
        strokeWidth="1.8"
      />

      {/* Angle Z arc at ABz */}
      <path
        d="M 206 184 A 36 36 0 0 1 229.7 150.2"
        fill="none"
        stroke="#818CF8"
        strokeWidth="2"
      />
      <text x="182" y="160" fill="#A5B4FC" fontSize="12" fontWeight="700" className="font-mono-math">
        Z = ?
      </text>

      <circle cx="198" cy="62" r="4" fill="#F8FAFC" />
      <text x="193" y="47" fill="#F8FAFC" fontSize="14" fontWeight="700">
        A
      </text>

      <circle cx="242" cy="184" r="4" fill="#F8FAFC" />
      <text x="238" y="206" fill="#F8FAFC" fontSize="14" fontWeight="700">
        B
      </text>
    </svg>
  );
};

const IsoscelesAltitudeSvg: React.FC = () => (
  <svg
    viewBox="0 0 420 230"
    className="w-full max-w-[420px] h-auto"
    role="img"
    aria-label="Tam giác cân ABC có AB bằng AC và M là trung điểm cạnh BC"
  >
    {/* Triangle ABC */}
    <polygon
      points="210,32 100,192 320,192"
      fill="rgba(56, 189, 248, 0.06)"
      stroke="#38BDF8"
      strokeWidth="2.2"
    />

    {/* Median AM */}
    <line x1="210" y1="32" x2="210" y2="192" stroke="#F59E0B" strokeWidth="2.2" />

    {/* Tick marks AB = AC */}
    <line x1="149" y1="108" x2="161" y2="116" stroke="#2DD4BF" strokeWidth="2" />
    <line x1="271" y1="108" x2="259" y2="116" stroke="#2DD4BF" strokeWidth="2" />

    {/* Double tick marks BM = MC */}
    <line x1="151" y1="186" x2="151" y2="198" stroke="#FBBF24" strokeWidth="2" />
    <line x1="157" y1="186" x2="157" y2="198" stroke="#FBBF24" strokeWidth="2" />
    <line x1="263" y1="186" x2="263" y2="198" stroke="#FBBF24" strokeWidth="2" />
    <line x1="269" y1="186" x2="269" y2="198" stroke="#FBBF24" strokeWidth="2" />

    {/* Vertices */}
    <circle cx="210" cy="32" r="4" fill="#F8FAFC" />
    <text x="205" y="21" fill="#F8FAFC" fontSize="14" fontWeight="700">
      A
    </text>

    <circle cx="100" cy="192" r="4" fill="#F8FAFC" />
    <text x="80" y="206" fill="#F8FAFC" fontSize="14" fontWeight="700">
      B
    </text>

    <circle cx="320" cy="192" r="4" fill="#F8FAFC" />
    <text x="328" y="206" fill="#F8FAFC" fontSize="14" fontWeight="700">
      C
    </text>

    <circle cx="210" cy="192" r="4" fill="#FBBF24" />
    <text x="204" y="214" fill="#FBBF24" fontSize="14" fontWeight="700">
      M
    </text>
  </svg>
);

const IsoscelesAngleBisectorSvg: React.FC = () => {
  // A(220, 28), B(101, 198), C(339, 198), H(220, 198)
  // M(140, 142), N(300, 142)
  return (
    <svg
      viewBox="0 0 440 240"
      className="w-full max-w-[440px] h-auto"
      role="img"
      aria-label="Tam giác ABC có AB = AC, góc A = 70 độ, phân giác AH, HM vuông góc AB và HN vuông góc AC"
    >
      <polygon
        points="220,28 101,198 339,198"
        fill="rgba(56, 189, 248, 0.05)"
        stroke="#38BDF8"
        strokeWidth="2.2"
      />
      {/* AH */}
      <line x1="220" y1="28" x2="220" y2="198" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="5 4" />
      {/* HM and HN */}
      <line x1="220" y1="198" x2="140" y2="142" stroke="#F59E0B" strokeWidth="2.2" />
      <line x1="220" y1="198" x2="300" y2="142" stroke="#F59E0B" strokeWidth="2.2" />

      {/* Right angle markers at M and N */}
      <polyline
        points="146,133 155,140 149,148"
        fill="none"
        stroke="#2DD4BF"
        strokeWidth="1.6"
      />
      <polyline
        points="294,133 285,140 291,148"
        fill="none"
        stroke="#2DD4BF"
        strokeWidth="1.6"
      />

      {/* Angle 70° at A */}
      <path d="M 200 57 A 35 35 0 0 0 240 57" fill="none" stroke="#2DD4BF" strokeWidth="1.8" />
      <text x="208" y="80" fill="#2DD4BF" fontSize="12" fontWeight="700" className="font-mono-math">
        70°
      </text>

      {/* Target angle MHN */}
      <path d="M 196 181 A 30 30 0 0 1 244 181" fill="none" stroke="#F43F5E" strokeWidth="2" />
      <text x="216" y="164" fill="#FB7185" fontSize="13" fontWeight="700">
        ?
      </text>

      {/* Labels */}
      <circle cx="220" cy="28" r="3.5" fill="#F8FAFC" />
      <text x="215" y="18" fill="#F8FAFC" fontSize="14" fontWeight="700">A</text>

      <circle cx="101" cy="198" r="3.5" fill="#F8FAFC" />
      <text x="82" y="211" fill="#F8FAFC" fontSize="14" fontWeight="700">B</text>

      <circle cx="339" cy="198" r="3.5" fill="#F8FAFC" />
      <text x="346" y="211" fill="#F8FAFC" fontSize="14" fontWeight="700">C</text>

      <circle cx="220" cy="198" r="3.5" fill="#FBBF24" />
      <text x="215" y="218" fill="#FBBF24" fontSize="14" fontWeight="700">H</text>

      <circle cx="140" cy="142" r="3.5" fill="#FBBF24" />
      <text x="118" y="141" fill="#FBBF24" fontSize="14" fontWeight="700">M</text>

      <circle cx="300" cy="142" r="3.5" fill="#FBBF24" />
      <text x="309" y="141" fill="#FBBF24" fontSize="14" fontWeight="700">N</text>
    </svg>
  );
};

const LineChartTempSvg: React.FC = () => {
  const points = [
    { time: '08:00', val: 22, x: 80 },
    { time: '10:00', val: 25, x: 155 },
    { time: '12:00', val: 29, x: 230 },
    { time: '14:00', val: 31, x: 305 },
    { time: '16:00', val: 26, x: 380 },
  ];
  // y range: 18°C -> y=190, 34°C -> y=30 (10px per °C)
  const toY = (v: number) => 190 - (v - 18) * 10;
  const pathData = points
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${toY(p.val)}`)
    .join(' ');

  return (
    <svg
      viewBox="0 0 440 235"
      className="w-full max-w-[440px] h-auto"
      role="img"
      aria-label="Biểu đồ đoạn thẳng nhiệt độ phòng máy chủ từ 08:00 đến 16:00"
    >
      <text x="220" y="20" textAnchor="middle" fill="#E2E8F0" fontSize="13" fontWeight="600">
        Nhiệt độ phòng máy chủ (°C)
      </text>

      {/* Grid lines */}
      {[20, 24, 28, 32].map((temp) => {
        const y = toY(temp);
        return (
          <g key={temp}>
            <line x1="56" y1={y} x2="405" y2={y} stroke="#1E293B" strokeDasharray="4 4" />
            <text
              x="48"
              y={y + 4}
              textAnchor="end"
              fill="#94A3B8"
              fontSize="11"
              className="font-mono-math"
            >
              {temp}°
            </text>
          </g>
        );
      })}

      {/* Axes */}
      <line x1="56" y1="30" x2="56" y2="195" stroke="#475569" strokeWidth="1.5" />
      <line x1="56" y1="195" x2="405" y2="195" stroke="#475569" strokeWidth="1.5" />

      {/* Line path */}
      <path d={pathData} fill="none" stroke="#06B6D4" strokeWidth="2.8" strokeLinejoin="round" />

      {/* Data nodes */}
      {points.map((p) => {
        const y = toY(p.val);
        return (
          <g key={p.time}>
            <circle cx={p.x} cy={y} r="5" fill="#0F172A" stroke="#22D3EE" strokeWidth="2.5" />
            <text
              x={p.x}
              y={y - 12}
              textAnchor="middle"
              fill="#F8FAFC"
              fontSize="12"
              fontWeight="700"
              className="font-mono-math"
            >
              {p.val}°C
            </text>
            <text
              x={p.x}
              y="214"
              textAnchor="middle"
              fill="#94A3B8"
              fontSize="11"
              className="font-mono-math"
            >
              {p.time}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

const PieChartSportsSvg: React.FC = () => {
  // Center (125, 115), radius 78
  // Angles (starting -90° top):
  // Bóng đá 45% = 162° (-90° to 72°)
  // Cầu lông 25% = 90° (72° to 162°)
  // Bơi lội 20% = 72° (162° to 234°)
  // Bóng rổ 10% = 36° (234° to 270°)
  const cx = 125;
  const cy = 115;
  const r = 78;

  const slices = [
    { label: 'Bóng đá', pct: 45, start: -90, end: 72, color: '#06B6D4' },
    { label: 'Cầu lông', pct: 25, start: 72, end: 162, color: '#10B981' },
    { label: 'Bơi lội', pct: 20, start: 162, end: 234, color: '#F59E0B' },
    { label: 'Bóng rổ', pct: 10, start: 234, end: 270, color: '#818CF8' },
  ];

  const polar = (deg: number, radius = r) => {
    const rad = (deg * Math.PI) / 180;
    return {
      x: cx + radius * Math.cos(rad),
      y: cy + radius * Math.sin(rad),
    };
  };

  return (
    <svg
      viewBox="0 0 440 230"
      className="w-full max-w-[440px] h-auto"
      role="img"
      aria-label="Biểu đồ quạt tròn tỉ lệ môn thể thao yêu thích của 200 học sinh khối 7"
    >
      <text x="220" y="20" textAnchor="middle" fill="#E2E8F0" fontSize="13" fontWeight="600">
        Khảo sát 200 học sinh khối 7
      </text>

      {slices.map((s) => {
        const p1 = polar(s.start);
        const p2 = polar(s.end);
        const largeArc = s.end - s.start > 180 ? 1 : 0;
        const mid = (s.start + s.end) / 2;
        const labelPos = polar(mid, r * 0.64);
        return (
          <g key={s.label}>
            <path
              d={`M ${cx} ${cy} L ${p1.x} ${p1.y} A ${r} ${r} 0 ${largeArc} 1 ${p2.x} ${p2.y} Z`}
              fill={s.color}
              stroke="#0A1324"
              strokeWidth="2"
            />
            <text
              x={labelPos.x}
              y={labelPos.y + 4}
              textAnchor="middle"
              fill="#070D18"
              fontSize="12"
              fontWeight="700"
              className="font-mono-math"
            >
              {s.pct}%
            </text>
          </g>
        );
      })}

      {/* Legend */}
      <g transform="translate(245, 68)">
        {slices.map((s, idx) => (
          <g key={s.label} transform={`translate(0, ${idx * 28})`}>
            <rect x="0" y="0" width="14" height="14" rx="3" fill={s.color} />
            <text x="22" y="12" fill="#E2E8F0" fontSize="13" fontWeight="500">
              {s.label}
            </text>
            <text
              x="128"
              y="12"
              textAnchor="end"
              fill="#94A3B8"
              fontSize="13"
              fontWeight="600"
              className="font-mono-math"
            >
              {s.pct}%
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
};

const TriangularPrismSvg: React.FC = () => (
  <svg
    viewBox="0 0 420 245"
    className="w-full max-w-[420px] h-auto"
    role="img"
    aria-label="Hình lăng trụ đứng tam giác vuông có hai cạnh góc vuông 6cm và 8cm, cạnh huyền 10cm, chiều cao 12cm"
  >
    {/* Bottom triangle: right angle at back-left B(140, 175), A(95, 208), C(295, 195) */}
    {/* Top triangle shifted up by 125px: B'(140, 50), A'(95, 83), C'(295, 70) */}

    {/* Hidden back edges (dashed) */}
    <line x1="140" y1="50" x2="140" y2="175" stroke="#64748B" strokeWidth="1.6" strokeDasharray="5 4" />
    <line x1="95" y1="208" x2="140" y2="175" stroke="#64748B" strokeWidth="1.6" strokeDasharray="5 4" />
    <line x1="140" y1="175" x2="295" y2="195" stroke="#64748B" strokeWidth="1.6" strokeDasharray="5 4" />

    {/* Shaded visible front faces */}
    <polygon
      points="95,83 295,70 295,195 95,208"
      fill="rgba(6, 182, 212, 0.08)"
      stroke="#38BDF8"
      strokeWidth="2"
    />
    <polygon
      points="140,50 95,83 295,70"
      fill="rgba(45, 212, 191, 0.14)"
      stroke="#38BDF8"
      strokeWidth="2"
    />

    {/* Right angle marker at B(140, 175) */}
    <polyline
      points="130,182 142,184 152,176.5"
      fill="none"
      stroke="#2DD4BF"
      strokeWidth="1.8"
    />

    {/* Dimension labels */}
    <text x="104" y="185" fill="#FBBF24" fontSize="12" fontWeight="700" className="font-mono-math">
      6 cm
    </text>
    <text x="215" y="175" fill="#FBBF24" fontSize="12" fontWeight="700" className="font-mono-math">
      8 cm
    </text>
    <text x="195" y="218" fill="#94A3B8" fontSize="12" fontWeight="600" className="font-mono-math">
      10 cm
    </text>
    <text x="310" y="138" fill="#22D3EE" fontSize="13" fontWeight="700" className="font-mono-math">
      h = 12 cm
    </text>
  </svg>
);

const TriangleInequalitySvg: React.FC = () => (
  <svg
    viewBox="0 0 420 200"
    className="w-full max-w-[420px] h-auto"
    role="img"
    aria-label="Minh họa tam giác cân với hai cạnh cho trước 4 cm và 9 cm"
  >
    <polygon
      points="210,34 140,162 280,162"
      fill="rgba(56, 189, 248, 0.06)"
      stroke="#38BDF8"
      strokeWidth="2.2"
    />
    <text x="150" y="96" fill="#E2E8F0" fontSize="13" fontWeight="700" className="font-mono-math">
      a
    </text>
    <text x="262" y="96" fill="#E2E8F0" fontSize="13" fontWeight="700" className="font-mono-math">
      b
    </text>
    <text x="210" y="182" textAnchor="middle" fill="#FBBF24" fontSize="13" fontWeight="700" className="font-mono-math">
      c (4 cm hoặc 9 cm?)
    </text>
    <text x="210" y="114" textAnchor="middle" fill="#94A3B8" fontSize="12">
      a + b &gt; c
    </text>
  </svg>
);
