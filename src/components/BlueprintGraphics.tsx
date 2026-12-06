import { motion } from 'motion/react';

type BlueprintVariant = 'floorplan' | 'elevation' | 'foundation' | 'commercial' | 'rebar';
type ServiceBlueprintType = 'cad' | 'boq' | 'site' | 'elevation';

export function ServiceBlueprintIcon({ type }: { type: ServiceBlueprintType }) {
  const strokeColor = '#2563EB';
  const mutedStroke = '#94A3B8';

  if (type === 'cad') {
    return (
      <svg viewBox="0 0 120 72" className="w-full h-18" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="112" height="64" rx="4" stroke={mutedStroke} strokeOpacity="0.35" strokeWidth="1" />
        <motion.path
          d="M16 14 H104 V58 H16 Z M54 14 V58 M16 36 H54 M78 36 H104"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="square"
          initial={{ pathLength: 0, opacity: 0.4 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
        />
        {[
          [13, 11],
          [51, 11],
          [101, 11],
          [13, 55],
          [51, 55],
          [101, 55],
        ].map(([x, y], i) => (
          <motion.rect
            key={i}
            x={x}
            y={y}
            width="6"
            height="6"
            fill={strokeColor}
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.45 + i * 0.05 }}
          />
        ))}
      </svg>
    );
  }

  if (type === 'boq') {
    return (
      <svg viewBox="0 0 120 72" className="w-full h-18" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="112" height="64" rx="4" stroke={mutedStroke} strokeOpacity="0.35" strokeWidth="1" />
        <motion.path
          d="M18 54 H102 M26 54 V34 H38 V54 M48 54 V24 H60 V54 M70 54 V16 H82 V54 M92 54 V28 H100 V54"
          stroke={strokeColor}
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.path
          d="M22 22 L46 16 L76 12 L98 20"
          stroke="#0F172A"
          strokeWidth="1.25"
          strokeDasharray="3 3"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
        />
      </svg>
    );
  }

  if (type === 'site') {
    return (
      <svg viewBox="0 0 120 72" className="w-full h-18" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="112" height="64" rx="4" stroke={mutedStroke} strokeOpacity="0.35" strokeWidth="1" />
        <motion.path
          d="M16 58 H104 M28 58 V20 H92 V58 M28 38 H92 M60 12 V62"
          stroke={strokeColor}
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.circle
          cx="60"
          cy="38"
          r="7"
          stroke="#0F172A"
          strokeWidth="1.25"
          initial={{ scale: 0.6, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.45 }}
        />
        <motion.path
          d="M56 38 L59 41 L65 35"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.65 }}
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 72" className="w-full h-18" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="112" height="64" rx="4" stroke={mutedStroke} strokeOpacity="0.35" strokeWidth="1" />
      <motion.path
        d="M18 58 H102 M26 58 V22 L54 14 V58 M54 24 H94 V58 M34 32 H46 V44 H34 Z M64 32 H84 M64 42 H84 M64 50 H84"
        stroke={strokeColor}
        strokeWidth="1.5"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}

export function ProjectBlueprintCanvas({
  variant,
  code,
  area,
  compact = false,
}: {
  variant: BlueprintVariant;
  code: string;
  area: string;
  compact?: boolean;
}) {
  return (
    <div
      className={`relative w-full overflow-hidden bg-[#0B1120] border border-slate-800/80 ${
        compact ? 'aspect-[4/3]' : 'aspect-[16/10]'
      }`}
    >
      {/* Blueprint coordinate grid */}
      <div
        className="absolute inset-0 opacity-30 transition-opacity duration-300 group-hover:opacity-50"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(59,130,246,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(59,130,246,0.22) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Subtle architectural scan sweep on hover (compositor transform only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-blue-400/10 to-transparent -translate-x-full group-hover:translate-x-[350%] transition-transform duration-1000 ease-out"
      />

      {/* Corner registration ticks */}
      <div className="absolute top-3 left-3 flex items-center gap-2 text-[11px] font-mono-tabular text-blue-300/90 z-10">
        <span>{code}</span>
        <span aria-hidden="true">·</span>
        <span className="text-slate-400">{area}</span>
      </div>
      <div className="absolute top-3 right-3 text-[10px] font-mono-tabular text-slate-400 z-10">
        SCALE 1:100
      </div>

      {/* Drafting corner brackets */}
      <svg
        viewBox="0 0 400 240"
        className="relative z-10 w-full h-full p-6 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        fill="none"
        aria-hidden="true"
      >
        {variant === 'floorplan' && (
          <>
            <motion.path
              d="M50 32 H350 M50 28 V36 M350 28 V36"
              stroke="#64748B"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            />
            <text x="176" y="25" fill="#94A3B8" fontSize="9" fontFamily="monospace">
              52&apos;-6&quot; SPAN
            </text>
            <motion.path
              d="M50 48 H350 V196 H50 Z M155 48 V196 M245 48 V196 M50 120 H155 M245 120 H350 M155 152 H245"
              stroke="#60A5FA"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.path
              d="M168 62 H232 V108 H168 Z M168 74 H232 M168 85 H232 M168 96 H232"
              stroke="#93C5FD"
              strokeWidth="1.2"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, delay: 0.25 }}
            />
            {[50, 155, 245, 350].map((cx, idx) =>
              [48, 120, 196].map((cy, idy) => (
                <motion.rect
                  key={`${cx}-${cy}`}
                  x={cx - 4}
                  y={cy - 4}
                  width="8"
                  height="8"
                  fill="#2563EB"
                  stroke="#DBEAFE"
                  strokeWidth="1"
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.25, delay: 0.4 + (idx + idy) * 0.05 }}
                />
              ))
            )}
            <path d="M128 120 A20 20 0 0 1 148 100" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3 2" />
            <path d="M252 120 A20 20 0 0 0 272 100" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3 2" />
          </>
        )}

        {variant === 'commercial' && (
          <>
            <path d="M40 202 H360" stroke="#475569" strokeWidth="1.5" />
            <motion.path
              d="M64 202 V68 H336 V202 M64 114 H336 M64 158 H336 M154 68 V202 M246 68 V202"
              stroke="#60A5FA"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
            />
            {[86, 108, 130, 176, 198, 220, 268, 290, 312].map((x, idx) => (
              <motion.line
                key={x}
                x1={x}
                y1="74"
                x2={x}
                y2="152"
                stroke="#38BDF8"
                strokeWidth="0.9"
                strokeOpacity="0.65"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + idx * 0.04 }}
              />
            ))}
            <text x="164" y="52" fill="#93C5FD" fontSize="10" fontFamily="monospace">
              22&apos;-0&quot; CLEAR BAY
            </text>
          </>
        )}

        {variant === 'elevation' && (
          <>
            <path d="M36 200 H364" stroke="#475569" strokeWidth="1.5" />
            <motion.path
              d="M60 200 V92 L170 52 V200 M170 86 H332 V200 M90 124 H140 V168 H90 Z M198 110 H304 V148 H198 Z M210 164 H246 V200 H210 Z"
              stroke="#60A5FA"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
            />
            {[208, 224, 240, 256, 272, 288].map((x, idx) => (
              <motion.line
                key={x}
                x1={x}
                y1="110"
                x2={x}
                y2="148"
                stroke="#93C5FD"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.35 + idx * 0.04 }}
              />
            ))}
            <path d="M332 86 H348 V94 H170" stroke="#38BDF8" strokeWidth="1.2" />
          </>
        )}

        {variant === 'foundation' && (
          <>
            <path d="M40 76 H360" stroke="#94A3B8" strokeWidth="1" strokeDasharray="5 4" />
            <text x="44" y="68" fill="#94A3B8" fontSize="9" fontFamily="monospace">
              EGL 0.00 m
            </text>
            <motion.path
              d="M110 82 H290 V116 H110 Z M130 116 V208 H152 V116 M189 116 V208 H211 V116 M248 116 V208 H270 V116 M182 36 V82 H218 V36"
              stroke="#60A5FA"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.path
              d="M120 94 H280 M120 106 H280"
              stroke="#38BDF8"
              strokeWidth="1.2"
              strokeDasharray="4 2"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.4 }}
            />
            <text x="148" y="224" fill="#93C5FD" fontSize="9" fontFamily="monospace">
              55 FT CAST-IN-SITU PILES
            </text>
          </>
        )}

        {variant === 'rebar' && (
          <>
            <motion.path
              d="M52 72 H348 V126 H52 Z M64 84 H336 V114 H64 Z"
              stroke="#60A5FA"
              strokeWidth="1.8"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.path
              d="M66 90 H140 L166 110 H234 L260 90 H334"
              stroke="#38BDF8"
              strokeWidth="2.2"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.15, delay: 0.2 }}
            />
            {[74, 92, 110, 128, 154, 180, 200, 220, 246, 272, 290, 308, 326].map((x, idx) => (
              <motion.line
                key={x}
                x1={x}
                y1="78"
                x2={x}
                y2="120"
                stroke="#93C5FD"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: 0.3 + idx * 0.03 }}
              />
            ))}
            <text x="64" y="162" fill="#93C5FD" fontSize="10" fontFamily="monospace">
              Ø16mm TOP/BOT · Ø10mm STIRRUP @ 5&quot; C/C
            </text>
            <text x="64" y="180" fill="#64748B" fontSize="9" fontFamily="monospace">
              40 FT OPTIMIZED STOCK CUTTING MATRIX
            </text>
          </>
        )}
      </svg>
    </div>
  );
}
