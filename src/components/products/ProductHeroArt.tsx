import type { ServiceId } from "@/content/modules";

/*
 * Four distinct isometric product hero illustrations sharing one art language:
 * white architectural slabs, thin module-colored strokes, restrained tints,
 * floating UI cards and Persian labels. Pure inline SVG (no external assets).
 */

const T = {
  white: "#FFFFFF",
  ink900: "#0E223D",
  ink700: "#33475F",
  ink600: "#5C6E84",
  ink500: "#7B8BA0",
  ink300: "#CBD5E1",
  ink200: "#E2E8F0",
  ink100: "#F1F5FA",
  ink50: "#F7F9FC",
  brand900: "#0B213F",
  brand700: "#17477F",
  brand600: "#1F5FBF",
  brand400: "#5B97EB",
  brand200: "#BBD4F8",
  brand100: "#E4EEFC",
  brand50: "#F2F7FE",
  asiyab700: "#087A86",
  asiyab600: "#0A909D",
  asiyab500: "#18A9B5",
  asiyab200: "#B7E6EB",
  asiyab100: "#DDF4F6",
  asiyab50: "#F0FAFB",
  bejoor700: "#146B55",
  bejoor600: "#1A836A",
  bejoor500: "#2C9F84",
  bejoor200: "#B5E2D2",
  bejoor100: "#DFF3EC",
  bejoor50: "#F1FAF6",
  ravi700: "#5142B8",
  ravi600: "#6657CE",
  ravi500: "#8173E0",
  ravi200: "#D6D0F7",
  ravi100: "#ECE9FB",
  ravi50: "#F6F4FD",
  sepidar700: "#8F5B0D",
  sepidar600: "#B7791F",
  sepidar500: "#D99A2E",
  sepidar200: "#F5DDB4",
  sepidar100: "#FBF0DC",
  sepidar50: "#FEF9F1",
} as const;

const svgStyle = { fontFamily: "var(--font-sans)" } as const;

function IsoSlab({
  x,
  y,
  w,
  h,
  d = 10,
  top,
  left,
  right,
  stroke,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  d?: number;
  top: string;
  left: string;
  right: string;
  stroke: string;
}) {
  const hw = w / 2;
  const hh = h / 2;
  return (
    <g>
      <ellipse cx={x} cy={y + hh + d + 8} rx={hw * 0.95} ry={hh * 0.5} fill={T.ink900} opacity="0.055" />
      <path d={`M${x - hw} ${y} L${x} ${y + hh} L${x} ${y + hh + d} L${x - hw} ${y + d} Z`} fill={left} />
      <path d={`M${x + hw} ${y} L${x} ${y + hh} L${x} ${y + hh + d} L${x + hw} ${y + d} Z`} fill={right} />
      <path
        d={`M${x - hw} ${y} L${x} ${y - hh} L${x + hw} ${y} L${x} ${y + hh} Z`}
        fill={top}
        stroke={stroke}
        strokeWidth="1.2"
      />
    </g>
  );
}

function SvgPill({
  x,
  y,
  width,
  height = 26,
  text,
  fill = T.white,
  stroke = T.ink200,
  textColor = T.ink700,
  fontSize = 12,
}: {
  x: number;
  y: number;
  width: number;
  height?: number;
  text: string;
  fill?: string;
  stroke?: string;
  textColor?: string;
  fontSize?: number;
}) {
  return (
    <g>
      <rect x={x - width / 2} y={y - height / 2} width={width} height={height} rx={height / 2} fill={fill} stroke={stroke} strokeWidth="1.1" />
      <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="central" fontSize={fontSize} fontWeight="500" fill={textColor}>
        {text}
      </text>
    </g>
  );
}

function Backdrop({ id, color }: { id: string; color: string }) {
  return (
    <defs>
      <radialGradient id={id} cx="50%" cy="48%" r="55%">
        <stop offset="0%" stopColor={color} stopOpacity="0.75" />
        <stop offset="65%" stopColor={color} stopOpacity="0.25" />
        <stop offset="100%" stopColor={color} stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

/* ------------------------------- آسیاب -------------------------------- */

function AsiyabHeroArt() {
  const files = [
    { label: "PDF", x: 78, y: 118, color: T.asiyab600 },
    { label: "Word", x: 152, y: 78, color: T.brand600 },
    { label: "Excel", x: 64, y: 188, color: T.bejoor600 },
    { label: "تصویر", x: 146, y: 152, color: T.ravi600 },
    { label: "صوت", x: 86, y: 252, color: T.sepidar600 },
  ];
  return (
    <svg viewBox="0 0 600 440" className="h-auto w-full" style={svgStyle} role="img" aria-label="نمایش ایزومتریک آسیاب: فایل‌های PDF، Word، Excel، تصویر و صوت وارد جریان استخراج می‌شوند و خروجی ساختاریافته در پایگاه داده ذخیره می‌شود.">
      <Backdrop id="asiyab-hero-bg" color={T.asiyab100} />
      <rect width="600" height="440" fill="url(#asiyab-hero-bg)" />

      {/* base stage */}
      <IsoSlab x={310} y={312} w={380} h={190} d={14} top={T.asiyab50} left={T.asiyab100} right={T.asiyab200} stroke={T.asiyab200} />

      {/* incoming files */}
      {files.map((file) => (
        <g key={file.label} transform={`translate(${file.x} ${file.y}) rotate(-6)`}>
          <rect x="-23" y="-29" width="46" height="58" rx="8" fill={T.white} stroke={T.ink200} strokeWidth="1.2" />
          <rect x="-15" y="-19" width="30" height="15" rx="4" fill={T.ink100} />
          <text x="0" y="-10.5" textAnchor="middle" dominantBaseline="central" fontSize="9" fontWeight="600" fill={file.color}>
            {file.label}
          </text>
          <path d="M-13 6h26M-13 13h26M-13 20h16" stroke={T.ink200} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="22" cy="-25" r="4.5" fill={file.color} />
        </g>
      ))}

      {/* flow lines into gate */}
      <g fill="none" stroke={T.asiyab500} strokeWidth="1.6" strokeDasharray="4 6" strokeLinecap="round" opacity="0.75">
        <path d="M120 170 C 190 190 210 220 262 236" />
        <path d="M152 152 C 200 176 216 206 252 226" />
        <path d="M110 246 C 176 248 214 246 258 242" />
      </g>

      {/* Asiyab extraction block */}
      <IsoSlab x={296} y={262} w={150} h={76} d={16} top={T.white} left={T.asiyab100} right={T.asiyab200} stroke={T.asiyab500} />
      <g>
        <rect x="262" y="176" width="68" height="86" rx="12" fill={T.white} stroke={T.asiyab500} strokeWidth="1.6" />
        <path d="M274 198h44M274 212h44M274 226h28" stroke={T.asiyab600} strokeWidth="3" strokeLinecap="round" />
        <rect x="274" y="238" width="26" height="12" rx="6" fill={T.asiyab100} stroke={T.asiyab200} />
        {/* scanning beam */}
        <path d="M262 190 L 236 166 M330 190 L 356 166" stroke={T.asiyab500} strokeWidth="1.6" strokeDasharray="3 4" opacity="0.7" />
        <circle cx="330" cy="160" r="5" fill={T.asiyab600} />
      </g>
      <SvgPill x={296} y={362} width={92} text="آسیاب" fill={T.asiyab600} stroke={T.asiyab600} textColor={T.white} fontSize={13} />

      {/* output card + DB */}
      <g>
        <path d="M366 258 C 410 250 430 244 456 246" fill="none" stroke={T.asiyab600} strokeWidth="2" strokeLinecap="round" />
        <path d="M452 240l8 6-9 5" fill="none" stroke={T.asiyab600} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g transform="translate(486 178) rotate(3)">
        <rect x="-72" y="-42" width="144" height="92" rx="16" fill={T.white} stroke={T.asiyab200} strokeWidth="1.4" />
        <ellipse cx="-46" cy="-18" rx="13" ry="13" fill={T.asiyab50} stroke={T.asiyab200} />
        <path d="M-52 -18a6 6 0 1 0 12 0a6 6 0 1 0 -12 0M-48 -14l8-8" stroke={T.asiyab700} strokeWidth="1.7" strokeLinecap="round" fill="none" />
        <text x="-24" y="-20" fontSize="11" fontWeight="500" fill={T.ink900} textAnchor="start">متن استخراج‌شده</text>
        <text x="-24" y="-6" fontSize="9.5" fill={T.ink500} textAnchor="start">آماده جست‌وجو</text>
        <path d="M-56 10h112M-56 22h112M-56 34h70" stroke={T.asiyab100} strokeWidth="6" strokeLinecap="round" />
        <rect x="30" y="42" width="42" height="20" rx="10" fill={T.asiyab600} />
        <text x="51" y="53" textAnchor="middle" dominantBaseline="central" fontSize="9.5" fontWeight="500" fill={T.white}>سند</text>
      </g>

      {/* database cylinder */}
      <g transform="translate(488 318)">
        <ellipse cx="0" cy="24" rx="38" ry="14" fill={T.ink900} opacity="0.06" />
        <path d="M-34 -14v28c0 9 68 9 68 0v-28" fill={T.asiyab100} stroke={T.asiyab500} strokeWidth="1.6" />
        <ellipse cx="0" cy="-14" rx="34" ry="13" fill={T.white} stroke={T.asiyab500} strokeWidth="1.6" />
        <path d="M-34 0c0 9 68 9 68 0" fill="none" stroke={T.asiyab500} strokeWidth="1.4" />
        <circle cx="0" cy="-14" r="4" fill={T.asiyab600} />
      </g>
      <SvgPill x={488} y={384} width={130} text="پایگاه داده قابل جست‌وجو" fill={T.white} stroke={T.asiyab200} fontSize={11.5} />

      {/* subtle index nodes */}
      <g fill={T.asiyab500} opacity="0.5">
        <circle cx="430" cy="92" r="2.5" />
        <circle cx="452" cy="72" r="2" />
        <circle cx="536" cy="108" r="2.5" />
      </g>
    </svg>
  );
}

/* ------------------------------- بجور -------------------------------- */

function BejoorHeroArt() {
  const satellites = [
    { label: "RSS", x: 128, y: 104 },
    { label: "خبری", x: 468, y: 96 },
    { label: "کانال", x: 96, y: 268 },
    { label: "وب", x: 498, y: 276 },
  ];
  const gates = [
    { label: "دریافت", x: 232, y: 150 },
    { label: "استخراج", x: 316, y: 186 },
    { label: "پردازش", x: 252, y: 246 },
    { label: "انتشار", x: 350, y: 300 },
  ];
  return (
    <svg viewBox="0 0 600 440" className="h-auto w-full" style={svgStyle} role="img" aria-label="نمایش ایزومتریک بجور: منابع بیرونی از جمله RSS، وب‌سایت خبری و کانال‌ها وارد چهار مرحله دریافت، استخراج، پردازش و انتشار می‌شوند و به یک گزارش مرتب می‌رسند.">
      <Backdrop id="bejoor-hero-bg" color={T.bejoor100} />
      <rect width="600" height="440" fill="url(#bejoor-hero-bg)" />

      {/* orbit guide */}
      <ellipse cx="300" cy="218" rx="218" ry="132" fill="none" stroke={T.bejoor500} strokeWidth="1.2" strokeDasharray="3 8" opacity="0.5" />
      <ellipse cx="300" cy="218" rx="162" ry="98" fill="none" stroke={T.bejoor500} strokeWidth="1" opacity="0.25" />

      {/* source satellites */}
      {satellites.map((sat, i) => (
        <g key={sat.label}>
          <path d={`M300 218 L ${sat.x} ${sat.y}`} stroke={T.bejoor500} strokeWidth="1.2" strokeDasharray="2 6" opacity="0.4" />
          <circle cx={sat.x} cy={sat.y} r="26" fill={T.white} stroke={T.bejoor500} strokeWidth="1.4" />
          <circle cx={sat.x} cy={sat.y} r="18" fill={T.bejoor50} />
          <circle cx={sat.x + 24} cy={sat.y - 20} r="4" fill={T.bejoor600} opacity={i % 2 === 0 ? 1 : 0.55} />
          <text x={sat.x} y={sat.y + 1} textAnchor="middle" dominantBaseline="central" fontSize="11.5" fontWeight="500" fill={T.bejoor700}>
            {sat.label}
          </text>
        </g>
      ))}

      {/* stage stones (isometric) */}
      {gates.map((gate, i) => (
        <g key={gate.label}>
          <IsoSlab
            x={gate.x}
            y={gate.y}
            w={84}
            h={44}
            d={8}
            top={T.white}
            left={T.bejoor50}
            right={T.bejoor100}
            stroke={T.bejoor200}
          />
          <text x={gate.x} y={gate.y - 4} textAnchor="middle" dominantBaseline="central" fontSize="11.5" fontWeight="500" fill={T.bejoor700}>
            {gate.label}
          </text>
          <circle cx={gate.x - 34} cy={gate.y - 22} r="9" fill={i === 2 ? T.bejoor600 : T.white} stroke={T.bejoor500} strokeWidth="1.2" />
          <text x={gate.x - 34} y={gate.y - 21.5} textAnchor="middle" dominantBaseline="central" fontSize="9.5" fontWeight="600" fill={i === 2 ? T.white : T.bejoor700}>
            {i + 1}
          </text>
        </g>
      ))}

      {/* connecting path */}
      <path
        d="M170 150 C 220 140 260 150 300 166 C 330 180 350 240 336 276 C 328 296 360 300 398 288"
        fill="none"
        stroke={T.bejoor600}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="1 9"
      />
      <g fill={T.bejoor600}>
        <circle cx="300" cy="166" r="4" />
        <circle cx="336" cy="276" r="4" />
      </g>

      {/* digest report card */}
      <g transform="translate(456 334) rotate(2)">
        <rect x="-96" y="-62" width="192" height="124" rx="18" fill={T.white} stroke={T.bejoor200} strokeWidth="1.5" />
        <rect x="-80" y="-46" width="26" height="26" rx="8" fill={T.bejoor50} stroke={T.bejoor200} />
        <path d="M-74 -38h14M-74 -32h9" stroke={T.bejoor700} strokeWidth="2" strokeLinecap="round" />
        <text x="-44" y="-38" fontSize="12.5" fontWeight="500" fill={T.ink900} textAnchor="start">گزارش هفتگی</text>
        <text x="-44" y="-23" fontSize="10" fill={T.ink500} textAnchor="start">۱۲ مطلب · ۳ منبع</text>
        <path d="M-80 -6h160M-80 8h160M-80 22h104" stroke={T.bejoor100} strokeWidth="7" strokeLinecap="round" />
        <rect x="-80" y="36" width="66" height="18" rx="9" fill={T.bejoor600} />
        <text x="-47" y="45" textAnchor="middle" dominantBaseline="central" fontSize="9" fontWeight="500" fill={T.white}>آماده انتشار</text>
        <rect x="6" y="36" width="40" height="18" rx="9" fill={T.bejoor50} stroke={T.bejoor200} />
        <text x="26" y="45" textAnchor="middle" dominantBaseline="central" fontSize="8.5" fill={T.bejoor700}>وب‌سایت</text>
        <rect x="52" y="36" width="30" height="18" rx="9" fill={T.bejoor50} stroke={T.bejoor200} />
        <text x="67" y="45" textAnchor="middle" dominantBaseline="central" fontSize="8.5" fill={T.bejoor700}>کانال</text>
      </g>

      {/* stamp badge */}
      <g transform="translate(142 356)">
        <circle r="34" fill={T.white} stroke={T.bejoor200} strokeWidth="1.4" />
        <circle r="25" fill={T.bejoor50} />
        <path d="M-11 0l7.5 7.5L12 -8" fill="none" stroke={T.bejoor600} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

/* ------------------------------- راوی -------------------------------- */

function RaviHeroArt() {
  return (
    <svg viewBox="0 0 600 440" className="h-auto w-full" style={svgStyle} role="img" aria-label="نمایش ایزومتریک راوی: پرسش فارسی از پایگاه داده به کوئری تبدیل می‌شود و پاسخ به شکل نمودار و شاخص نمایش داده می‌شود.">
      <Backdrop id="ravi-hero-bg" color={T.ravi100} />
      <rect width="600" height="440" fill="url(#ravi-hero-bg)" />

      {/* DB cylinders */}
      <g>
        <IsoSlab x={150} y={296} w={176} h={92} d={12} top={T.ravi50} left={T.ravi100} right={T.ravi200} stroke={T.ravi200} />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(150 ${226 + i * 34})`}>
            <path d="M-52 0v20c0 13 104 13 104 0V0" fill={i === 0 ? T.white : T.ravi50} stroke={T.ravi500} strokeWidth="1.6" />
            <ellipse cx="0" cy="0" rx="52" ry="18" fill={T.white} stroke={T.ravi500} strokeWidth="1.6" />
            <ellipse cx="0" cy="0" rx="28" ry="9" fill={T.ravi100} />
            <circle cx="-58" cy="12" r="3.2" fill={T.ravi600} />
          </g>
        ))}
      </g>
      <SvgPill x={150} y={380} width={104} text="پایگاه داده" fill={T.white} stroke={T.ravi200} textColor={T.ravi700} />

      {/* question bubble */}
      <g transform="translate(300 96)">
        <rect x="-104" y="-32" width="208" height="62" rx="20" fill={T.white} stroke={T.ravi500} strokeWidth="1.6" />
        <path d="M-64 30l-14 26 38-26" fill={T.white} stroke={T.ravi500} strokeWidth="1.6" strokeLinejoin="round" />
        <text x="0" y="-2" textAnchor="middle" dominantBaseline="central" fontSize="13" fontWeight="500" fill={T.ink900}>
          روند فروش شش ماه گذشته چگونه بوده؟
        </text>
        <circle cx="-84" cy="10" r="3" fill={T.ravi500} />
        <path d="M-72 10h124" stroke={T.ravi100} strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* flow */}
      <path d="M282 132 C 250 180 214 196 176 206" fill="none" stroke={T.ravi500} strokeWidth="1.8" strokeDasharray="4 6" strokeLinecap="round" />
      <path d="M370 122 C 410 140 428 156 438 178" fill="none" stroke={T.ravi500} strokeWidth="1.8" strokeDasharray="4 6" strokeLinecap="round" />

      {/* SQL chip */}
      <g transform="translate(408 108) rotate(2)">
        <rect x="-70" y="-26" width="140" height="52" rx="12" fill={T.brand900} />
        <circle cx="-54" cy="-13" r="3" fill={T.asiyab500} />
        <circle cx="-44" cy="-13" r="3" fill={T.sepidar500} />
        <text x="-38" y="-9" fontSize="9" fontWeight="600" fill={T.ravi200}>SQL</text>
        <path d="M-54 4h78M-54 14h56M10 4h28" stroke={T.brand400} strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      </g>

      {/* result panel */}
      <g transform="translate(430 272) rotate(-1.5)">
        <rect x="-128" y="-68" width="256" height="156" rx="20" fill={T.white} stroke={T.ravi200} strokeWidth="1.5" />
        <ellipse cx="-96" cy="-44" rx="12" ry="12" fill={T.ravi50} />
        <path d="M-101 -42l4 4 7-8" fill="none" stroke={T.ravi600} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <text x="-76" y="-47" fontSize="12" fontWeight="500" fill={T.ink900} textAnchor="start">پاسخ تحلیلی</text>
        <text x="-76" y="-32" fontSize="9.5" fill={T.ink500} textAnchor="start">۶ ماه · میلیون تومان (نمایشی)</text>
        <rect x="44" y="-58" width="68" height="26" rx="13" fill={T.ravi50} stroke={T.ravi200} />
        <text x="78" y="-44.5" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="600" fill={T.ravi700}>۱٬۱۲۰</text>

        {/* chart */}
        <g transform="translate(-10 0)">
          <path d="M-104 54h208" stroke={T.ink200} strokeWidth="1" />
          {[34, 52, 44, 64, 76].map((h, i) => (
            <rect key={i} x={-94 + i * 40} y={54 - h} width="22" height={h} rx="6" fill={i === 4 ? T.ravi600 : T.ravi500} opacity={i === 4 ? 1 : 0.45 + i * 0.1} />
          ))}
          <path d="M-83 20 L-43 6 L-3 14 L37 -6 L77 -18" fill="none" stroke={T.ravi700} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" opacity="0.55" />
          <circle cx="77" cy="-18" r="4" fill={T.ravi600} />
        </g>
      </g>

      {/* scenario branch */}
      <g transform="translate(108 112)">
        <rect x="-62" y="-24" width="124" height="48" rx="14" fill={T.white} stroke={T.ravi200} strokeWidth="1.2" />
        <text x="0" y="-7" textAnchor="middle" fontSize="10.5" fontWeight="500" fill={T.ravi700}>سناریوسازی</text>
        <text x="0" y="9" textAnchor="middle" fontSize="8.5" fill={T.ink500}>در صورت پشتیبانی</text>
      </g>
      <path d="M150 140 C 150 160 160 172 178 180" fill="none" stroke={T.ravi500} strokeWidth="1.4" strokeDasharray="3 5" opacity="0.7" />

      {/* engine chips */}
      <g>
        <SvgPill x={308} y={400} width={66} text="SQLite" fill={T.white} stroke={T.ink200} textColor={T.ink600} fontSize={10} />
        <SvgPill x={384} y={400} width={90} text="PostgreSQL" fill={T.white} stroke={T.ink200} textColor={T.ink600} fontSize={10} />
        <SvgPill x={474} y={400} width={84} text="SQL Server" fill={T.white} stroke={T.ink200} textColor={T.ink600} fontSize={10} />
      </g>
    </svg>
  );
}

/* --------------------------- دستیار سپیدار --------------------------- */

function SepidarHeroArt() {
  return (
    <svg viewBox="0 0 600 440" className="h-auto w-full" style={svgStyle} role="img" aria-label="نمایش ایزومتریک دستیار سپیدار: اتصال از شبکه داخلی به سپیدار و نمایش کالا، موجودی و پیش‌فاکتور در یک محیط وب فارسی.">
      <Backdrop id="sepidar-hero-bg" color={T.sepidar100} />
      <rect width="600" height="440" fill="url(#sepidar-hero-bg)" />

      {/* Sepidar terminal (left) */}
      <g>
        <IsoSlab x={150} y={288} w={164} h={88} d={12} top={T.sepidar50} left={T.sepidar100} right={T.sepidar200} stroke={T.sepidar200} />
        <g transform="translate(150 196)">
          <rect x="-62" y="-64" width="124" height="128" rx="18" fill={T.white} stroke={T.sepidar500} strokeWidth="1.6" />
          <rect x="-46" y="-48" width="34" height="34" rx="10" fill={T.sepidar50} stroke={T.sepidar200} />
          <path d="M-38 -38h18M-38 -30h18M-38 -22h10" stroke={T.sepidar600} strokeWidth="2.2" strokeLinecap="round" />
          <text x="-2" y="-36" fontSize="12.5" fontWeight="500" fill={T.ink900} textAnchor="start">سپیدار</text>
          <text x="-2" y="-20" fontSize="9.5" fill={T.ink500} textAnchor="start">سامانه اصلی ثبت</text>
          <path d="M-46 4h92M-46 18h92M-46 32h58" stroke={T.sepidar100} strokeWidth="7" strokeLinecap="round" />
        </g>
        <SvgPill x={150} y={374} width={128} text="اطلاعات کسب‌وکار" fill={T.white} stroke={T.sepidar200} textColor={T.sepidar700} />
      </g>

      {/* connector bridge */}
      <g>
        <path d="M222 240 C 276 276 320 268 368 236" fill="none" stroke={T.sepidar500} strokeWidth="3" strokeLinecap="round" />
        <path d="M222 240 C 276 276 320 268 368 236" fill="none" stroke={T.white} strokeWidth="1.4" strokeDasharray="2 12" strokeLinecap="round" />
        <circle cx="292" cy="264" r="5" fill={T.sepidar600} />
        <circle cx="334" cy="256" r="4" fill={T.sepidar500} opacity="0.7" />
        {/* connector node */}
        <g transform="translate(292 322)">
          <rect x="-84" y="-22" width="168" height="44" rx="16" fill={T.white} stroke={T.sepidar200} strokeWidth="1.3" />
          <circle cx="-62" cy="0" r="9" fill={T.sepidar50} stroke={T.sepidar500} strokeWidth="1.4" />
          <path d="M-66 0h8M-62 -4v8" stroke={T.sepidar600} strokeWidth="1.6" strokeLinecap="round" />
          <text x="-44" y="1" fontSize="11" fontWeight="500" fill={T.sepidar700} textAnchor="start">اتصال در شبکه داخلی</text>
        </g>
      </g>

      {/* web workspace panel (right) */}
      <g transform="translate(440 212) rotate(1.5)">
        <rect x="-138" y="-128" width="276" height="252" rx="22" fill={T.white} stroke={T.sepidar200} strokeWidth="1.6" />
        {/* top row */}
        <rect x="-118" y="-108" width="98" height="24" rx="12" fill={T.sepidar50} stroke={T.sepidar200} />
        <text x="-69" y="-95.5" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="500" fill={T.sepidar700}>محیط وب فارسی</text>
        <circle cx="112" cy="-96" r="9" fill={T.sepidar50} />
        <circle cx="112" cy="-96" r="3" fill={T.sepidar600} />

        {/* search field */}
        <rect x="-118" y="-68" width="236" height="34" rx="12" fill={T.ink50} stroke={T.ink200} />
        <circle cx="-100" cy="-51" r="5.5" fill="none" stroke={T.ink500} strokeWidth="1.6" />
        <path d="M-96 -47l4 4" stroke={T.ink500} strokeWidth="1.6" strokeLinecap="round" />
        <text x="-84" y="-50.5" fontSize="10.5" fill={T.ink500} textAnchor="start">جست‌وجوی نام یا کد کالا…</text>

        {/* goods rows */}
        {[
          { name: "کالای نمونه A", code: "K-101", stock: "۴۲", w: 118 },
          { name: "کالای نمونه B", code: "K-102", stock: "۸", w: 96 },
        ].map((row, i) => (
          <g key={row.code} transform={`translate(-118 ${-18 + i * 42})`}>
            <rect x="0" y="-16" width="236" height="36" rx="10" fill={i === 0 ? T.sepidar50 : T.white} stroke={i === 0 ? T.sepidar200 : T.ink200} />
            <rect x="10" y="-9" width="18" height="18" rx="6" fill={T.white} stroke={T.sepidar200} />
            <text x="38" y="-4" fontSize="10.5" fontWeight="500" fill={T.ink900} textAnchor="start">{row.name}</text>
            <text x="38" y="8" fontSize="8.5" fill={T.ink500} textAnchor="start">{row.code}</text>
            <text x="152" y="-3" fontSize="10.5" fill={T.sepidar700} textAnchor="middle">موجودی {row.stock}</text>
            <circle cx="214" cy="2" r="8" fill={i === 0 ? T.sepidar600 : T.ink200} />
            <path d="M210 2l3 3 5-5.5" fill="none" stroke={T.white} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}

        {/* proforma summary */}
        <rect x="-118" y="76" width="236" height="32" rx="12" fill={T.sepidar50} stroke={T.sepidar200} />
        <text x="-104" y="92.5" fontSize="10" fontWeight="500" fill={T.sepidar700} textAnchor="start">پیش‌فاکتور · ۲ ردیف</text>
        <text x="104" y="92.5" fontSize="10.5" fontWeight="600" fill={T.ink900} textAnchor="end">۸٬۷۵۰٬۰۰۰ تومان</text>
      </g>

      {/* floating check chip */}
      <g transform="translate(374 86)">
        <rect x="-88" y="-22" width="176" height="44" rx="22" fill={T.white} stroke={T.sepidar200} strokeWidth="1.3" />
        <circle cx="-64" cy="0" r="12" fill={T.sepidar600} />
        <path d="M-69 0l4 4 7-8" fill="none" stroke={T.white} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="-44" y="0.5" fontSize="11" fontWeight="500" fill={T.sepidar700} textAnchor="start">آماده ثبت در سپیدار</text>
      </g>
    </svg>
  );
}

export function ProductHeroArt({ id }: { id: ServiceId }) {
  switch (id) {
    case "asiyab":
      return <AsiyabHeroArt />;
    case "bejoor":
      return <BejoorHeroArt />;
    case "ravi":
      return <RaviHeroArt />;
    case "sepidar":
      return <SepidarHeroArt />;
  }
}
