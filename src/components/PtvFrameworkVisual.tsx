/** The four layers of the Path to Value framework, top to bottom, with a tile for each element. */
export default function PtvFrameworkVisual() {
  return (
    <svg viewBox="110 45 780 560" className="h-auto w-full" aria-hidden="true">

      {/* Layer 1: Direct the Investment */}
      <g>
        <rect x={120} y={60} width={760} height={110} fill="#1a1a1a" opacity={0.04} stroke="#1a1a1a" strokeWidth={0.5} strokeOpacity={0.15}/>
        <rect x={120} y={60} width={4} height={110} fill="#1a1a1a" opacity={0.9}/>
        <g transform="translate(270,90)">
          <rect x={-22} y={3} width={44} height={44} fill="none" stroke="#1a1a1a" strokeWidth={2}/>
          <circle cx={0} cy={25} r={8} fill="#1a1a1a" opacity={0.9}/>
          <circle cx={-14} cy={13} r={2.5} fill="#1a1a1a" opacity={0.5}/>
          <circle cx={14} cy={13} r={2.5} fill="#1a1a1a" opacity={0.5}/>
          <circle cx={0} cy={40} r={2.5} fill="#1a1a1a" opacity={0.5}/>
        </g>
        <g transform="translate(500,90)">
          <rect x={-22} y={3} width={44} height={44} fill="none" stroke="#1a1a1a" strokeWidth={2}/>
          <path d="M-12,18 Q0,12 12,18 Q0,24 -12,18" fill="none" stroke="#1a1a1a" strokeWidth={1.8} opacity={0.8}/>
          <path d="M-12,32 Q0,26 12,32 Q0,38 -12,32" fill="none" stroke="#1a1a1a" strokeWidth={1.8} opacity={0.5}/>
          <circle cx={0} cy={25} r={3} fill="#1a1a1a"/>
        </g>
        <g transform="translate(730,90)">
          <rect x={-22} y={3} width={44} height={44} fill="none" stroke="#1a1a1a" strokeWidth={2}/>
          <line x1={-10} y1={14} x2={-10} y2={36} stroke="#1a1a1a" strokeWidth={1.8} opacity={0.6}/>
          <line x1={0} y1={14} x2={0} y2={36} stroke="#1a1a1a" strokeWidth={1.8} opacity={0.8}/>
          <line x1={10} y1={14} x2={10} y2={36} stroke="#1a1a1a" strokeWidth={1.8} opacity={0.6}/>
          <path d="M-14,25 L14,25" stroke="#1a1a1a" strokeWidth={1.5} opacity={0.4}/>
        </g>
        <line x1={298} y1={115} x2={472} y2={115} stroke="#1a1a1a" strokeWidth={0.8} opacity={0.12} strokeDasharray="4,4"/>
        <line x1={528} y1={115} x2={702} y2={115} stroke="#1a1a1a" strokeWidth={0.8} opacity={0.12} strokeDasharray="4,4"/>
      </g>

      {/* Cross-layer connectors 1→2 */}
      <g opacity={0.12}>
        <path d="M270,140 C270,170 270,190 270,205" stroke="#1a1a1a" strokeWidth={1} fill="none"/>
        <path d="M500,140 C500,170 500,190 500,205" stroke="#1a1a1a" strokeWidth={1} fill="none"/>
        <path d="M730,140 C730,170 730,190 730,205" stroke="#1a1a1a" strokeWidth={1} fill="none"/>
        <path d="M300,140 C380,175 420,185 470,205" stroke="#1a1a1a" strokeWidth={0.6} fill="none"/>
        <path d="M700,140 C620,175 580,185 530,205" stroke="#1a1a1a" strokeWidth={0.6} fill="none"/>
      </g>

      {/* Layer 2: Equip the Teams */}
      <g>
        <rect x={120} y={200} width={760} height={110} fill="#1a1a1a" opacity={0.035} stroke="#1a1a1a" strokeWidth={0.5} strokeOpacity={0.12}/>
        <rect x={120} y={200} width={4} height={110} fill="#1a1a1a" opacity={0.7}/>
        <g transform="translate(270,230)">
          <rect x={-22} y={3} width={44} height={44} fill="none" stroke="#1a1a1a" strokeWidth={1.8}/>
          <circle cx={0} cy={25} r={14} fill="none" stroke="#1a1a1a" strokeWidth={1.5} opacity={0.5}/>
          <circle cx={0} cy={25} r={6} fill="none" stroke="#1a1a1a" strokeWidth={1.5} opacity={0.7}/>
          <circle cx={0} cy={25} r={2} fill="#1a1a1a" opacity={0.9}/>
        </g>
        <g transform="translate(500,230)">
          <rect x={-22} y={3} width={44} height={44} fill="none" stroke="#1a1a1a" strokeWidth={1.8}/>
          <circle cx={-8} cy={18} r={4} fill="none" stroke="#1a1a1a" strokeWidth={1.5} opacity={0.7}/>
          <circle cx={8} cy={18} r={4} fill="none" stroke="#1a1a1a" strokeWidth={1.5} opacity={0.7}/>
          <circle cx={0} cy={33} r={4} fill="none" stroke="#1a1a1a" strokeWidth={1.5} opacity={0.5}/>
          <line x1={-4} y1={22} x2={-2} y2={29} stroke="#1a1a1a" strokeWidth={1} opacity={0.3}/>
          <line x1={4} y1={22} x2={2} y2={29} stroke="#1a1a1a" strokeWidth={1} opacity={0.3}/>
        </g>
        <g transform="translate(730,230)">
          <rect x={-22} y={3} width={44} height={44} fill="none" stroke="#1a1a1a" strokeWidth={1.8}/>
          <path d="M-14,20 L-6,30 L2,16 L10,28 L14,22" fill="none" stroke="#1a1a1a" strokeWidth={1.8} opacity={0.7}/>
          <line x1={-14} y1={36} x2={14} y2={36} stroke="#1a1a1a" strokeWidth={1} opacity={0.3}/>
        </g>
        <line x1={298} y1={255} x2={472} y2={255} stroke="#1a1a1a" strokeWidth={0.8} opacity={0.1} strokeDasharray="4,4"/>
        <line x1={528} y1={255} x2={702} y2={255} stroke="#1a1a1a" strokeWidth={0.8} opacity={0.1} strokeDasharray="4,4"/>
      </g>

      {/* Cross-layer connectors 2→3 */}
      <g opacity={0.1}>
        <path d="M270,285 C260,310 240,330 220,345" stroke="#1a1a1a" strokeWidth={0.8} fill="none"/>
        <path d="M270,285 C340,315 370,330 400,345" stroke="#1a1a1a" strokeWidth={0.6} fill="none"/>
        <path d="M500,285 C470,315 440,330 410,345" stroke="#1a1a1a" strokeWidth={0.6} fill="none"/>
        <path d="M500,285 C540,315 560,330 590,345" stroke="#1a1a1a" strokeWidth={0.6} fill="none"/>
        <path d="M730,285 C740,310 760,330 780,345" stroke="#1a1a1a" strokeWidth={0.8} fill="none"/>
        <path d="M730,285 C660,315 630,330 600,345" stroke="#1a1a1a" strokeWidth={0.6} fill="none"/>
      </g>

      {/* Layer 3: Enable the System */}
      <g>
        <rect x={120} y={340} width={760} height={110} fill="#1a1a1a" opacity={0.03} stroke="#1a1a1a" strokeWidth={0.5} strokeOpacity={0.1}/>
        <rect x={120} y={340} width={4} height={110} fill="#1a1a1a" opacity={0.55}/>
        <g transform="translate(215,370)">
          <rect x={-20} y={5} width={40} height={40} fill="none" stroke="#1a1a1a" strokeWidth={1.5} strokeOpacity={0.55}/>
          <rect x={-6} y={12} width={12} height={8} fill="none" stroke="#1a1a1a" strokeWidth={1.3} opacity={0.7}/>
          <rect x={-14} y={28} width={10} height={8} fill="none" stroke="#1a1a1a" strokeWidth={1.3} opacity={0.5}/>
          <rect x={4} y={28} width={10} height={8} fill="none" stroke="#1a1a1a" strokeWidth={1.3} opacity={0.5}/>
          <line x1={0} y1={20} x2={0} y2={24} stroke="#1a1a1a" strokeWidth={1} opacity={0.4}/>
          <line x1={-9} y1={24} x2={9} y2={24} stroke="#1a1a1a" strokeWidth={1} opacity={0.4}/>
          <line x1={-9} y1={24} x2={-9} y2={28} stroke="#1a1a1a" strokeWidth={1} opacity={0.4}/>
          <line x1={9} y1={24} x2={9} y2={28} stroke="#1a1a1a" strokeWidth={1} opacity={0.4}/>
        </g>
        <g transform="translate(405,370)">
          <rect x={-20} y={5} width={40} height={40} fill="none" stroke="#1a1a1a" strokeWidth={1.5} strokeOpacity={0.55}/>
          <path d="M-10,18 Q-2,14 2,22 Q6,30 12,25" fill="none" stroke="#1a1a1a" strokeWidth={1.8} opacity={0.65}/>
          <path d="M-10,30 Q-2,26 2,34 Q6,38 12,34" fill="none" stroke="#1a1a1a" strokeWidth={1.3} opacity={0.35}/>
          <circle cx={-10} cy={18} r={2} fill="#1a1a1a" opacity={0.5}/>
          <circle cx={12} cy={25} r={2} fill="#1a1a1a" opacity={0.5}/>
        </g>
        <g transform="translate(595,370)">
          <rect x={-20} y={5} width={40} height={40} fill="none" stroke="#1a1a1a" strokeWidth={1.5} strokeOpacity={0.55}/>
          <circle cx={-8} cy={16} r={3.5} fill="#1a1a1a" opacity={0.5}/>
          <circle cx={10} cy={20} r={3.5} fill="#1a1a1a" opacity={0.4}/>
          <circle cx={-4} cy={34} r={3.5} fill="#1a1a1a" opacity={0.4}/>
          <circle cx={8} cy={34} r={3.5} fill="#1a1a1a" opacity={0.3}/>
          <line x1={-6} y1={19} x2={7} y2={21} stroke="#1a1a1a" strokeWidth={0.8} opacity={0.35}/>
          <line x1={-6} y1={19} x2={-3} y2={31} stroke="#1a1a1a" strokeWidth={0.8} opacity={0.35}/>
          <line x1={8} y1={23} x2={7} y2={31} stroke="#1a1a1a" strokeWidth={0.8} opacity={0.35}/>
          <line x1={-1} y1={34} x2={5} y2={34} stroke="#1a1a1a" strokeWidth={0.8} opacity={0.25}/>
        </g>
        <g transform="translate(785,370)">
          <rect x={-20} y={5} width={40} height={40} fill="none" stroke="#1a1a1a" strokeWidth={1.5} strokeOpacity={0.55}/>
          <path d="M-14,25 L-6,25 L-3,14 L3,36 L6,25 L14,25" fill="none" stroke="#1a1a1a" strokeWidth={1.8} opacity={0.6}/>
        </g>
        <line x1={243} y1={395} x2={377} y2={395} stroke="#1a1a1a" strokeWidth={0.6} opacity={0.08} strokeDasharray="4,4"/>
        <line x1={433} y1={395} x2={567} y2={395} stroke="#1a1a1a" strokeWidth={0.6} opacity={0.08} strokeDasharray="4,4"/>
        <line x1={623} y1={395} x2={757} y2={395} stroke="#1a1a1a" strokeWidth={0.6} opacity={0.08} strokeDasharray="4,4"/>
      </g>

      {/* Cross-layer connectors 3→4 */}
      <g opacity={0.1}>
        <path d="M215,425 C230,450 250,465 270,485" stroke="#1a1a1a" strokeWidth={0.8} fill="none"/>
        <path d="M405,425 C430,450 460,465 490,485" stroke="#1a1a1a" strokeWidth={0.6} fill="none"/>
        <path d="M595,425 C580,450 540,465 510,485" stroke="#1a1a1a" strokeWidth={0.6} fill="none"/>
        <path d="M785,425 C770,450 750,465 730,485" stroke="#1a1a1a" strokeWidth={0.8} fill="none"/>
      </g>

      {/* Layer 4: Sustain and Evolve */}
      <g>
        <rect x={120} y={480} width={760} height={110} fill="#1a1a1a" opacity={0.025} stroke="#1a1a1a" strokeWidth={0.5} strokeOpacity={0.08}/>
        <rect x={120} y={480} width={4} height={110} fill="#1a1a1a" opacity={0.4}/>
        <g transform="translate(270,510)">
          <rect x={-22} y={3} width={44} height={44} fill="none" stroke="#1a1a1a" strokeWidth={1.5} strokeOpacity={0.45}/>
          <path d="M-8,16 A12,12 0 1,1 -12,28" fill="none" stroke="#1a1a1a" strokeWidth={1.5} opacity={0.55}/>
          <polygon points="-14,25 -8,28 -10,22" fill="#1a1a1a" opacity={0.55}/>
          <circle cx={4} cy={24} r={3} fill="#1a1a1a" opacity={0.35}/>
        </g>
        <g transform="translate(500,510)">
          <rect x={-22} y={3} width={44} height={44} fill="none" stroke="#1a1a1a" strokeWidth={1.5} strokeOpacity={0.45}/>
          <rect x={-12} y={30} width={24} height={4} fill="#1a1a1a" opacity={0.25}/>
          <rect x={-9} y={24} width={18} height={4} fill="#1a1a1a" opacity={0.35}/>
          <rect x={-6} y={18} width={12} height={4} fill="#1a1a1a" opacity={0.5}/>
          <polygon points="0,10 4,16 -4,16" fill="#1a1a1a" opacity={0.6}/>
        </g>
        <g transform="translate(730,510)">
          <rect x={-22} y={3} width={44} height={44} fill="none" stroke="#1a1a1a" strokeWidth={1.5} strokeOpacity={0.45}/>
          <polygon points="0,12 14,25 0,38 -14,25" fill="none" stroke="#1a1a1a" strokeWidth={1.5} opacity={0.6}/>
          <polygon points="0,18 7,25 0,32 -7,25" fill="#1a1a1a" opacity={0.25}/>
          <circle cx={0} cy={25} r={2.5} fill="#1a1a1a" opacity={0.7}/>
        </g>
        <line x1={298} y1={535} x2={472} y2={535} stroke="#1a1a1a" strokeWidth={0.6} opacity={0.08} strokeDasharray="4,4"/>
        <line x1={528} y1={535} x2={702} y2={535} stroke="#1a1a1a" strokeWidth={0.6} opacity={0.08} strokeDasharray="4,4"/>
      </g>
    </svg>
  );
}
